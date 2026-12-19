const header=document.querySelector('header');
function syncHeader(){header.classList.toggle('scrolled',scrollY>0)}
window.addEventListener('scroll',syncHeader,{passive:true});
window.addEventListener('pageshow',syncHeader);
syncHeader();
const canvas = document.getElementById('matrix-canvas');
        const ctx = canvas.getContext('2d');
        const chars = '01GETUPPROTOCOLABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const fontSize = 18;
        let columns, drops;

        function initMatrix() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            columns = Math.floor(canvas.width / fontSize);
            drops = Array.from({length:columns},()=>Math.floor(Math.random()*canvas.height/fontSize));
        }

        function drawMatrix() {
            ctx.fillStyle = 'rgba(36, 37, 34, 0.14)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#D8FF02';
            ctx.font = fontSize + 'px Cubic, monospace';

            for (let i = 0; i < drops.length; i++) {
                const text = chars.charAt(Math.floor(Math.random() * chars.length));
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }
        initMatrix();
        window.addEventListener('resize', initMatrix);
        setInterval(drawMatrix, 60);
        