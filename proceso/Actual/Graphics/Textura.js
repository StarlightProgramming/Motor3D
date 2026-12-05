

export class Textura {
    constructor(imagen = null) {
        this.imagen = imagen;
        this.width = imagen ? imagen.naturalWidth : 0;
        this.height = imagen ? imagen.naturalHeight : 0;

        this.data = null;

        if (imagen) {
            const canvas = document.createElement("canvas");
            canvas.width = this.width;
            canvas.height = this.height;

            const ctx = canvas.getContext("2d", {
                willReadFrequently: true
            });

            ctx.drawImage(imagen, 0, 0);

            this.data = ctx.getImageData(
                0, 0,
                this.width,
                this.height
            ).data;
        }
    }

    verifyUV(uv) {
        return (
            uv.u >= 0 && uv.u <= 1 &&
            uv.v >= 0 && uv.v <= 1
        );
    }

    retrieveColor(uv) {
        if (!this.data || !this.verifyUV(uv)) {
            return null;
        }

        const x = Math.floor(uv.u * (this.width - 1));
        const y = Math.floor(uv.v * (this.height - 1));

        const index = (y * this.width + x) * 4;

        return {
            r: this.data[index],
            g: this.data[index + 1],
            b: this.data[index + 2],
            a: this.data[index + 3]
        };
    }
}
