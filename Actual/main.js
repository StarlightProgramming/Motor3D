
        const canvas = document.getElementById("camara");
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        let mouse = [];

        import { Vector3 } from "./Math/Vector3D.js";
        import { Ligth } from "./Scene/Light.js";
        import { Camara } from "./Scene/Camera.js";
        import { Escena } from "./Scene/Scene.js";
        import { Render } from "./Graphics/Renderer.js";
        import { Primitivas } from "./Graphics/Primitives.js";
        import { Figura3D } from "./Scene/Figura3D.js";
        import { Color } from "./Math/Color.js";
        import { OBJLoader } from "./OBJ/OBJ.loader.js";
        import { Textura } from "./Graphics/Textura.js";
        
        let luz = new Ligth();
        let cam = new Camara(0, 0, -200, 500);
        let escena1 = new Escena();
        let renderer = new Render(canvas);
        let figuras = new Primitivas()
        let objLoader = new OBJLoader();
        let cubomesh = figuras.cubo(1);
        let tetraedro = figuras.piramide(1, 1, 1);
        escena1.cambiar_camara(cam);

        let cubo1 = new Figura3D(tetraedro);
        cubo1.transform.scaleTo(new Vector3(50, 50, 50));
        cubo1.transform.moveto(new Vector3(0, 0, 0));
        let cubo2 = new Figura3D(cubomesh);

        const imagen = new Image();
        imagen.onload = () => {
            const textura = new Textura(imagen);
            cubo2.material.changeTextura(textura);
        };

        imagen.src = "./texturas/textura_caja _simple _inicio.png";

        cubo2.transform.scaleTo(new Vector3(50, 50, 50));
        cubo2.transform.moveto(new Vector3(0, 0, -100));
        cubo2.transform.rotateTo(new Vector3(0, 45, 0));
        //escena1.agregar(cubo1);
        escena1.agregar(cubo2);

        /*let mono = new Figura3D(await objLoader.load_Local("./OBJ/suzanne.obj"));
        mono = mono.center()
        console.log("MONO: ", mono.mesh);
        escena1.agregar(mono);
        mono.transform.scaleTo(new Vector3(25, 25, 25));
        mono.transform.moveto(new Vector3(0, 0, -150));
        mono.material.changeColor(new Color(0, 0, 255));*/



        if(luz){
            luz.transform.position = cam.transform.position;
            luz.transform.moveby(new Vector3(200, 0, 0));
            escena1.agregar_luz(luz);
        }

        renderer.render(escena1);
        cubo1.material.changeColor(new Color(255, 0, 0));

        
        let i1 = 255, i2 = 0, i3 = 0;
        let j1 = -1, j2 = -2, j3 = -3;
        let i = 0, j = 0, l = 0;
        function loop()
        //48719386
        {
            cubo2.transform.rotateBy(new Vector3(i, j, l));
            cubo2.material.changeColor(new Color(i1, i2, i3));
           //console.log(cubo1.mesh.triangulos[0].normales.A);
           //console.log(cubo1.mesh.triangulos[0].normales.B);
           //console.log(cubo1.mesh.triangulos[0].normales.C);
           //console.log(cubo1.transform.rotation);
           //console.log("/////////////////////");
           //console.log("ROJO", cubo2.transform.position.z, "uno", cubo1.transform.position.z);
            if(luz != null)
            {
                //luz.material.changeColor(new Color(i1, i2, i3, 255));
                luz.transform.rotateBy(new Vector3(i, j, l));
            }
            if(i1 <= 0)
            {
                i1 = 0;
                j1 *= -1;
            }
            else if(i1 >= 255)
            {
                i1 = 255;
                j1 *= -1;
            }
            if(i2 <= 0)
            {
                i2 = 0;
                j2 *= -1;
            }
            else if(i2 >= 255)
            {
                i2 = 255;
                j2 *= -1;
            }
            if(i3 <= 0)
            {
                i3 = 0;
                j3 *= -1;
            }
            else if(i3 >= 255)
            {
                i3 = 255;
                j3 *= -1;
            }
            i1 += j1;
            i2 += j2;
            i3 += j3;

            renderer.render(escena1);
            requestAnimationFrame(loop);
        }
        loop();

        document.addEventListener("click", (event) => {
            //if(luz != null)
            {
                if(i == -5)
                {
                    i = 5;
                }
                else if(i == 5)
                {
                    i = 0;
                    j = -5;
                }
                else if(j == -5)
                {
                    j = 5;
                }
                else if(j == 5)
                {
                    j = 0;
                    l = -5;
                }
                else if(l == -5)
                {
                    l = 5;
                }
                else if(l == 5)
                {
                    l = 0;
                }
                else
                {
                    i = -5;
                }
            }
        });
        mouse["x"] = 0;
        mouse["y"] = 0;
        mouse["z"] = 0;
        document.addEventListener("mousemove", (event) => {
            mouse["x"] = event.clientX - canvas.width/2;
            mouse["y"] = -event.clientY + canvas.height/2;

            if(luz != null)
            {
                luz.transform.moveto(new Vector3(mouse["x"], mouse["y"], mouse["z"]));
            }
            //cubo2.transform.moveto(new Vector3(mouse["x"], mouse["y"], mouse["z"]));
           //console.log(mouse["z"]);
        });
        canvas.addEventListener('wheel', (evento) => {
            evento.preventDefault(); 

            mouse["z"] -= evento.deltaY/100;
            if(luz != null)
            {
                luz.transform.moveto(new Vector3(mouse["x"], mouse["y"], mouse["z"]));
            }
            console.log(mouse["z"]);
        });





        document.getElementById("fileInput").addEventListener("change", async (event) => {
            const archivo = event.target.files[0];
            if (archivo) {
                const objeto = await objLoader.load_User(archivo);
                let figura = new Figura3D(objeto);
                //escena1.agregar(figura);
                luz = figura;
                figura.transform.scaleTo(new Vector3(50, 50, 50));
                figura.transform.moveto(new Vector3(0, 0, -150));
                figura.material.changeColor(new Color(0, 255, 0, 255));
            }
        });