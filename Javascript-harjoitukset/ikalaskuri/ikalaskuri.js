function laskeIka(syntymaaika, tanaan = new Date()) {

    if (typeof syntymaaika !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(syntymaaika)) {
        return null;
    }

    const [vuosi, kuukausi, paiva] = syntymaaika.split("-").map(Number);

    if (vuosi < 1900 || vuosi > 9999) {
        return null;
    }

    const syntymapaiva = new Date(vuosi, kuukausi - 1, paiva);

    if (
        syntymapaiva.getFullYear() !== vuosi ||
        syntymapaiva.getMonth() !== kuukausi - 1 ||
        syntymapaiva.getDate() !== paiva
    ) {
        return null;
    }

    if (!(tanaan instanceof Date) || isNaN(tanaan.getTime())) {
        return null;
    }

    const tanaanVuosi = tanaan.getFullYear();
    const tanaanKuukausi = tanaan.getMonth() + 1;
    const tanaanPaiva = tanaan.getDate();

    if (
        vuosi > tanaanVuosi ||
        (vuosi === tanaanVuosi && kuukausi > tanaanKuukausi) ||
        (vuosi === tanaanVuosi && kuukausi === tanaanKuukausi && paiva > tanaanPaiva)
    ) {
        return null;
    }

    let ika = tanaanVuosi - vuosi;

    let syntymapaivanKuukausi = kuukausi;
    let syntymapaivanPaiva = paiva;

    if (
        kuukausi === 2 &&
        paiva === 29 &&
        !(
            tanaanVuosi % 400 === 0 ||
            (tanaanVuosi % 4 === 0 && tanaanVuosi % 100 !== 0)
        )
    ) {
        syntymapaivanKuukausi = 3;
        syntymapaivanPaiva = 1;
    }

    if (
        tanaanKuukausi < syntymapaivanKuukausi ||
        (tanaanKuukausi === syntymapaivanKuukausi && tanaanPaiva < syntymapaivanPaiva)
    ) {
        ika--;
    }

    return ika;
}

console.log(laskeIka("1987-04-07"));
