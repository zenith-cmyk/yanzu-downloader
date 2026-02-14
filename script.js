async function fetchData() {
    const input = document.getElementById('urlInput').value;
    const loader = document.getElementById('loader');
    const resultPanel = document.getElementById('resultPanel');
    const log = document.getElementById('terminalLog');
    const card = document.getElementById('downloadCard');

    if (!input) {
        typeWriter("CRITICAL_ERROR: URL_MISSING.", log, true);
        return;
    }

    // Reset & Show UI
    resultPanel.style.display = 'block';
    card.style.display = 'none';
    loader.style.display = 'block';
    log.innerHTML = '';

    typeWriter("CONNECTING TO TIKWM_NETWORK...", log, false, async () => {
        try {
            // Memanggil API TikWM
            const response = await fetch(`https://www.tikwm.com/api/?url=${encodeURIComponent(input)}`);
            const res = await response.json();

            if (res.code === 0) { // Code 0 artinya sukses di TikWM
                const data = res.data;
                loader.style.display = 'none';
                log.innerHTML += '<span style="display:block; color:var(--primary-neon)">> DATA_DECRYPTED_SUCCESSFULLY</span>';
                
                // Update UI dengan data asli
                card.style.display = 'flex';
                document.getElementById('videoTitle').innerText = data.title.substring(0, 20) + "...";
                
                // Link Video (Tanpa Watermark)
                document.getElementById('downloadMp4').href = data.play;
                document.getElementById('downloadMp4').setAttribute('target', '_blank');
                
                // Link Audio (MP3)
                document.getElementById('downloadMp3').href = data.music;
                document.getElementById('downloadMp3').setAttribute('target', '_blank');

            } else {
                throw new Error("INVALID_URL_OR_SERVER_REJECTION");
            }
        } catch (error) {
            loader.style.display = 'none';
            typeWriter("ERROR: " + error.message, log, true);
        }
    });
}

// Fungsi typeWriter tetap sama
function typeWriter(text, element, isError, callback) {
    element.innerHTML = "";
    let i = 0;
    element.style.color = isError ? "var(--secondary-neon)" : "var(--text-dim)";
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 30);
        } else if (callback) callback();
    }
    type();
}
