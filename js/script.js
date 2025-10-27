document.addEventListener("DOMContentLoaded", () => {
    // todo tu código actual dentro de este bloque
    const imageUpload = document.getElementById('imageUpload');
    const profileImage = document.getElementById('profileImage');
    const colorPrincipalInput = document.getElementById('colorPrincipal');
    const colorAcentoInput = document.getElementById('colorAcento');
    const flipCardBtn = document.getElementById('flipCardBtn');
    const cardInner = document.getElementById('cardInner');
    const downloadCardBtn = document.getElementById('downloadCardBtn');
    const root = document.documentElement;

    // --- Lógica para Cambiar Imagen ---
    if (profileImage && imageUpload) {
        profileImage.parentElement.addEventListener('click', (e) => {
            e.preventDefault(); 
            imageUpload.click();
        });

        imageUpload.addEventListener('change', (event) => {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    profileImage.src = e.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // --- Lógica para Cambiar Colores ---
    colorPrincipalInput.addEventListener('input', (e) => {
        root.style.setProperty('--color-principal', e.target.value);
    });

    colorAcentoInput.addEventListener('input', (e) => {
        root.style.setProperty('--color-acento', e.target.value);
    });

    // --- Lógica para Girar la Tarjeta ---
    flipCardBtn.addEventListener('click', () => {
        cardInner.style.transform = cardInner.style.transform === 'rotateY(180deg)' ? '' : 'rotateY(180deg)';
    });

    // --- Lógica para Descargar la Tarjeta (CON CORRECCIÓN) ---
    // --- Lógica para Descargar la Tarjeta (DOM-TO-IMAGE) ---
    // --- DESCARGAR TARJETA CON DOM-TO-IMAGE (FUNCIONAL) ---
        downloadCardBtn.addEventListener('click', () => {
            const isFlipped = cardInner.style.transform === 'rotateY(180deg)';
            const elementToCapture = isFlipped 
                ? document.getElementById('cardBackDiv') 
                : document.getElementById('cardFrontDiv');

            const fileName = isFlipped ? 'tarjeta-reverso.png' : 'tarjeta-frente.png';

            // Ocultar bordes de contenteditable
            const editables = elementToCapture.querySelectorAll('[contenteditable="true"]');
            editables.forEach(el => el.style.outline = 'none');

            // Aplicar colores reales antes de exportar
            const computedStyle = getComputedStyle(root);
            const colorPrincipal = computedStyle.getPropertyValue('--color-principal').trim() || '#044229';
            const colorAcento = computedStyle.getPropertyValue('--color-acento').trim() || '#c9a957';

            const fillsPrincipales = elementToCapture.querySelectorAll('.shape-fill-1');
            const fillsAcento = elementToCapture.querySelectorAll('.shape-fill-2');
            const marcoImagen = elementToCapture.querySelector('.marco-imagen');
            const viñetasTraseras = elementToCapture.querySelectorAll('.lista-trasera-item-viñeta');

            const estilosOriginales = {
                principales: [],
                acentos: [],
                marcoBorder: marcoImagen ? marcoImagen.style.borderColor : '',
                marcoBg: marcoImagen ? marcoImagen.style.backgroundColor : '',
                viñetas: []
            };

            fillsPrincipales.forEach((el, i) => {
                estilosOriginales.principales[i] = el.style.fill;
                el.style.fill = colorPrincipal;
            });
            fillsAcento.forEach((el, i) => {
                estilosOriginales.acentos[i] = el.style.fill;
                el.style.fill = colorAcento;
            });
            viñetasTraseras.forEach((el, i) => {
                estilosOriginales.viñetas[i] = el.style.backgroundColor;
                el.style.backgroundColor = colorAcento;
            });
            if (marcoImagen) {
                marcoImagen.style.borderColor = colorAcento;
                marcoImagen.style.backgroundColor = colorAcento;
            }

            // --- OPCIONES DOM TO IMAGE ---
            const scale = 2;
            const options = {
                width: elementToCapture.offsetWidth * scale,
                height: elementToCapture.offsetHeight * scale,
                quality: 1,
                bgcolor: 'transparent',
                style: {
                    transform: `scale(${scale})`,
                    transformOrigin: 'top left',
                    background: 'transparent'
                }
            };

            // --- CAPTURAR Y DESCARGAR ---
        // --- DESCARGAR TARJETA (VERSIÓN ROBUSTA) ---
        // --- DESCARGAR TARJETA (VERSIÓN FINAL SIN DESCARGAS MÚLTIPLES) ---

        // Elimina event listeners anteriores si existían
        downloadCardBtn.replaceWith(downloadCardBtn.cloneNode(true));
        const newDownloadCardBtn = document.getElementById('downloadCardBtn');

        let isDownloading = false; // Bloqueo para evitar múltiples clics

            newDownloadCardBtn.addEventListener('click', async () => {
                if (isDownloading) return; // Evita que se dispare varias veces
                isDownloading = true;
                newDownloadCardBtn.textContent = "Descargando...";

                const domToImageLib = window.domtoimage || window.domtoimageMore;
                if (!domToImageLib) {
                    alert("⚠️ La librería dom-to-image-more no está disponible.");
                    isDownloading = false;
                    newDownloadCardBtn.textContent = "Descargar Tarjeta";
                    return;
                }

                const isFlipped = cardInner.style.transform === 'rotateY(180deg)';
                const elementToCapture = isFlipped 
                    ? document.getElementById('cardBackDiv') 
                    : document.getElementById('cardFrontDiv');
                const fileName = isFlipped ? 'tarjeta-reverso.png' : 'tarjeta-frente.png';

                const editables = elementToCapture.querySelectorAll('[contenteditable="true"]');
                editables.forEach(el => el.style.outline = 'none');

                const computedStyle = getComputedStyle(root);
                const colorPrincipal = computedStyle.getPropertyValue('--color-principal').trim() || '#044229';
                const colorAcento = computedStyle.getPropertyValue('--color-acento').trim() || '#c9a957';

                const fillsPrincipales = elementToCapture.querySelectorAll('.shape-fill-1');
                const fillsAcento = elementToCapture.querySelectorAll('.shape-fill-2');
                const marcoImagen = elementToCapture.querySelector('.marco-imagen');
                const viñetasTraseras = elementToCapture.querySelectorAll('.lista-trasera-item-viñeta');

                const originales = {
                    principales: [],
                    acentos: [],
                    viñetas: [],
                    marcoBorder: marcoImagen ? marcoImagen.style.borderColor : '',
                    marcoBg: marcoImagen ? marcoImagen.style.backgroundColor : ''
                };

                fillsPrincipales.forEach((el, i) => { originales.principales[i] = el.style.fill; el.style.fill = colorPrincipal; });
                fillsAcento.forEach((el, i) => { originales.acentos[i] = el.style.fill; el.style.fill = colorAcento; });
                viñetasTraseras.forEach((el, i) => { originales.viñetas[i] = el.style.backgroundColor; el.style.backgroundColor = colorAcento; });
                if (marcoImagen) { marcoImagen.style.borderColor = colorAcento; marcoImagen.style.backgroundColor = colorAcento; }

                    try {
                    const clone = elementToCapture.cloneNode(true);

                    // 🖼️ Esperar a que todas las imágenes estén cargadas antes de capturar
                    const images = clone.querySelectorAll('img');
                    await Promise.all(
                        Array.from(images).map(
                            (img) =>
                                new Promise((resolve) => {
                                    const clonedImg = new Image();
                                    clonedImg.crossOrigin = 'anonymous';
                                    clonedImg.src = img.src;
                                    clonedImg.onload = () => {
                                        img.src = clonedImg.src;
                                        resolve();
                                    };
                                    clonedImg.onerror = resolve; // continuar aunque una imagen falle
                                })
                        )
                    );

                    // 🔧 Corrección SVGs
                    const svgs = clone.querySelectorAll('svg');
                    svgs.forEach(svg => {
                        svg.style.transform = '';
                        svg.style.transformOrigin = '';
                        svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
                        svg.style.width = '100%';
                    });

                    const wrapper = document.createElement('div');
                    wrapper.style.background = getComputedStyle(elementToCapture).backgroundColor || '#ffffff';
                    wrapper.style.width = elementToCapture.offsetWidth + 'px';
                    wrapper.style.height = elementToCapture.offsetHeight + 'px';
                    wrapper.style.display = 'inline-block';
                    wrapper.style.boxSizing = 'border-box';
                    wrapper.style.position = 'fixed';
                    wrapper.style.left = '-99999px';
                    wrapper.style.top = '0';
                    wrapper.appendChild(clone);
                    document.body.appendChild(wrapper);

                    // 📸 Generar imagen a escala 2x
                    const scale = 2;
                    const options = {
                        width: wrapper.offsetWidth * scale,
                        height: wrapper.offsetHeight * scale,
                        quality: 1,
                        bgcolor: 'transparent',
                        style: {
                            transform: `scale(${scale})`,
                            transformOrigin: 'top left',
                            background: 'transparent'
                        }
                    };

                    const dataUrl = await domToImageLib.toPng(wrapper, options);
                    const link = document.createElement('a');
                    link.download = fileName;
                    link.href = dataUrl;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    document.body.removeChild(wrapper);

                } catch (err) {
                    console.error('Error al generar la imagen:', err);
                    alert('Hubo un problema al generar la imagen.');
                } finally {
                    editables.forEach(el => el.style.outline = '');
                    fillsPrincipales.forEach((el, i) => el.style.fill = originales.principales[i] || '');
                    fillsAcento.forEach((el, i) => el.style.fill = originales.acentos[i] || '');
                    viñetasTraseras.forEach((el, i) => el.style.backgroundColor = originales.viñetas[i] || '');
                    if (marcoImagen) {
                        marcoImagen.style.borderColor = originales.marcoBorder;
                        marcoImagen.style.backgroundColor = originales.marcoBg;
                    }
                    isDownloading = false;
                    newDownloadCardBtn.textContent = "Descargar Tarjeta";
                }
            });
        });

        // --- 📄 DESCARGAR FRENTE Y REVERSO COMO PDF ---
    // --- 📄 DESCARGAR FRENTE Y REVERSO EN UNA SOLA HOJA ---
document.getElementById('downloadPdfBtn').addEventListener('click', async () => {
    const cardFront = document.getElementById('cardFrontDiv');
    const cardBack = document.getElementById('cardBackDiv');

    // Esperar que se carguen todas las imágenes
    const waitForImages = (el) => Promise.all(
        Array.from(el.querySelectorAll('img')).map(img => {
        if (img.complete) return Promise.resolve();
        return new Promise(res => { img.onload = img.onerror = res; });
        })
    );

    await waitForImages(cardFront);
    await waitForImages(cardBack);

    // Capturar ambas caras como canvas
    const frontCanvas = await domtoimage.toCanvas(cardFront, { scale: 2, useCORS: true });
    const backCanvas = await domtoimage.toCanvas(cardBack, { scale: 2, useCORS: true });

    // Crear PDF en formato A4 horizontal
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 10;
    const usableWidth = (pageWidth - margin * 3) / 2; // espacio para dos imágenes lado a lado

    // Calcular altura proporcional
    const ratio = frontCanvas.width / frontCanvas.height;
    const imgHeight = usableWidth / ratio;

    // Añadir frente (izquierda)
    pdf.addImage(frontCanvas.toDataURL('image/png'), 'PNG', margin, (pageHeight - imgHeight) / 2, usableWidth, imgHeight);

    // Añadir reverso (derecha)
    pdf.addImage(backCanvas.toDataURL('image/png'), 'PNG', margin * 2 + usableWidth, (pageHeight - imgHeight) / 2, usableWidth, imgHeight);

    pdf.save('tarjeta-doble.pdf');
    });

});