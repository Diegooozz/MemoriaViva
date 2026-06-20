document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. GESTIÓN DE SESIÓN ---
    const vistaLogin = document.getElementById('vista-login');
    const vistaRegistro = document.getElementById('vista-registro');
    const vistaPrincipal = document.getElementById('vista-principal');
    
    // Estado del usuario
    let usuarioActual = { nombre: "Explorador", correo: "correo@ejemplo.com", reseñasHechas: 2, xp: 850 };

    document.getElementById('ir-a-registro').addEventListener('click', () => { vistaLogin.classList.add('oculto'); vistaRegistro.classList.remove('oculto'); });
    document.getElementById('ir-a-login').addEventListener('click', () => { vistaRegistro.classList.add('oculto'); vistaLogin.classList.remove('oculto'); });

    function actualizarDatosEnPantalla() {
        document.querySelectorAll('.nombre-usuario-dinamico').forEach(el => el.textContent = usuarioActual.nombre);
        document.querySelectorAll('.inicial-usuario').forEach(el => el.textContent = usuarioActual.nombre.charAt(0).toUpperCase());
        document.getElementById('perfil-correo-txt').textContent = usuarioActual.correo;
        document.getElementById('contador-visitas').textContent = usuarioActual.reseñasHechas;
        document.getElementById('contador-xp').textContent = usuarioActual.xp;
    }

    function entrarALaApp(nombre, correo) {
        usuarioActual.nombre = nombre; usuarioActual.correo = correo;
        actualizarDatosEnPantalla();
        vistaLogin.classList.add('oculto'); vistaRegistro.classList.add('oculto'); vistaPrincipal.classList.remove('oculto');
    }

    document.getElementById('formulario-login').addEventListener('submit', (e) => {
        e.preventDefault(); const email = document.getElementById('login-email').value;
        entrarALaApp(email.split('@')[0].toUpperCase(), email);
    });
    document.getElementById('formulario-registro').addEventListener('submit', (e) => {
        e.preventDefault(); entrarALaApp(document.getElementById('reg-nombre').value, document.getElementById('reg-email').value);
    });
    document.getElementById('btn-cerrar-sesion').addEventListener('click', () => {
        vistaPrincipal.classList.add('oculto'); vistaLogin.classList.remove('oculto');
    });

    // --- 2. NAVEGACIÓN ---
    const enlacesNav = document.querySelectorAll('.nav-link');
    const secciones = document.querySelectorAll('.seccion-app');

    enlacesNav.forEach(enlace => {
        enlace.addEventListener('click', (e) => {
            e.preventDefault();
            enlacesNav.forEach(l => l.classList.remove('activo'));
            secciones.forEach(sec => sec.classList.add('oculto'));
            e.currentTarget.classList.add('activo');
            document.getElementById(e.currentTarget.getAttribute('data-target')).classList.remove('oculto');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // --- 3. EXPLORAR: BASE DE DATOS Y BUSCADOR ---
    const lugaresData = [
        {
            id: "machupicchu",
            titulo: "Machu Picchu",
            img: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=800&q=80",
            cultura: "Inca",
            ubicacion: "Urubamba, Cuzco",
            epoca: "Siglo XV (aprox. 1450 d.C.)",
            descBreve: "Santuario histórico y maravilla del mundo. RA disponible.",
            descCompleta: "Considerada una obra maestra de la arquitectura y la ingeniería. Sus peculiares características arquitectónicas y paisajísticas, y el velo de misterio que ha tejido a su alrededor buena parte de la literatura, la han convertido en uno de los destinos turísticos más populares del planeta.",
            curioso: "A pesar de estar construida en una zona de fallas sísmicas, la técnica de construcción inca (piedras talladas que encajan sin argamasa) ha permitido que las estructuras resistan terremotos durante siglos."
        },
        {
            id: "huacapucllana",
            titulo: "Huaca Pucllana",
            img: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80",
            cultura: "Cultura Lima",
            ubicacion: "Miraflores, Lima",
            epoca: "200 d.C. - 700 d.C.",
            descBreve: "Gran pirámide de adobe en pleno corazón de la ciudad.",
            descCompleta: "Es un gran edificio piramidal de adobe que sirvió como un importante centro ceremonial y administrativo. Representa el poder y la organización de la sociedad Lima temprana.",
            curioso: "Fue construida usando la técnica del 'libro librero', donde los adobes se colocan verticalmente y separados, absorbiendo así las ondas sísmicas sin colapsar."
        },
        {
            id: "nazca",
            titulo: "Líneas de Nazca",
            img: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=800&q=80",
            cultura: "Cultura Nazca",
            ubicacion: "Desierto de Nazca, Ica",
            epoca: "500 a.C. - 500 d.C.",
            descBreve: "Misteriosos geoglifos gigantes en el desierto.",
            descCompleta: "Son antiguos geoglifos trazados en las pampas de Jumana. Están compuestos por varios cientos de figuras que abarcan desde simples líneas hasta complejas figuras de animales.",
            curioso: "Debido a la escasez de lluvia y la ausencia de viento en la zona, las líneas se han conservado de manera natural por más de dos milenios."
        },
        {
            id: "caral",
            titulo: "Ciudad Sagrada de Caral",
            img: "https://images.unsplash.com/photo-1603565816030-6b389eeb23cb?auto=format&fit=crop&w=800&q=80",
            cultura: "Civilización Caral",
            ubicacion: "Valle de Supe, Lima",
            epoca: "3000 a.C. - 1800 a.C.",
            descBreve: "La ciudad más antigua de América.",
            descCompleta: "Con más de 5000 años de antigüedad, Caral es contemporánea a civilizaciones como Egipto y Mesopotamia. Destaca por sus monumentales pirámides truncas y su compleja organización social basada en el intercambio pacífico.",
            curioso: "En las excavaciones de Caral no se han encontrado armas de guerra, lo que sugiere que fue una sociedad basada enteramente en el comercio y la religión."
        }
    ];

    const contenedorLugares = document.getElementById('contenedor-lugares');
    const modalLugar = document.getElementById('modal-lugar');

    function renderizarLugares(filtro = "") {
        contenedorLugares.innerHTML = "";
        const lugaresFiltrados = lugaresData.filter(l => 
            l.titulo.toLowerCase().includes(filtro.toLowerCase()) || 
            l.cultura.toLowerCase().includes(filtro.toLowerCase())
        );

        lugaresFiltrados.forEach(lugar => {
            const card = document.createElement('div');
            card.className = 'tarjeta-lugar';
            card.innerHTML = `
                <img src="${lugar.img}" alt="${lugar.titulo}">
                <div class="info-lugar">
                    <h3>${lugar.titulo}</h3>
                    <p style="color: var(--terracotta); font-weight: bold; font-size: 0.8rem; margin-bottom: 5px;">${lugar.cultura}</p>
                    <p>${lugar.descBreve}</p>
                </div>
            `;
            card.addEventListener('click', () => abrirModalLugar(lugar));
            contenedorLugares.appendChild(card);
        });

        if(lugaresFiltrados.length === 0) {
            contenedorLugares.innerHTML = "<p style='grid-column: 1/-1; text-align: center; color: var(--mine-shaft);'>No se encontraron lugares con esa búsqueda.</p>";
        }
    }

    // Buscador en tiempo real
    document.getElementById('buscador-lugares').addEventListener('input', (e) => {
        renderizarLugares(e.target.value);
    });

    function abrirModalLugar(lugar) {
        document.getElementById('modal-lugar-titulo').textContent = lugar.titulo;
        document.getElementById('modal-lugar-img').src = lugar.img;
        document.getElementById('modal-lugar-cultura').textContent = lugar.cultura;
        document.getElementById('modal-lugar-ubicacion').textContent = lugar.ubicacion;
        document.getElementById('modal-lugar-epoca').textContent = lugar.epoca;
        document.getElementById('modal-lugar-desc').textContent = lugar.descCompleta;
        document.getElementById('modal-lugar-curioso').textContent = lugar.curioso;
        modalLugar.classList.remove('oculto');
    }

    document.getElementById('cerrar-modal-lugar').addEventListener('click', () => modalLugar.classList.add('oculto'));
    
    renderizarLugares(); // Inicializar tarjetas

    // --- 4. SISTEMA DE RESEÑAS Y COMENTARIOS ---
    let reseñasGlobales = [
        { id: 1, lugar: "Caral", usuario: "Elena Torres", texto: "El nivel de detalle es asombroso. Muy educativo.", estrellas: "★★★★★", comentarios: [{ user: "Admin", text: "¡Gracias por visitarnos!"}] },
        { id: 2, lugar: "Machu Picchu", usuario: "Carlos99", texto: "Impresionante recorrido, la IA funcionó perfecto.", estrellas: "★★★★★", comentarios: [] }
    ];

    const contenedorResenas = document.getElementById('contenedor-resenas-publicas');
    const modalComentarios = document.getElementById('modal-comentarios');
    let resenaActivaId = null;

    function renderizarResenas() {
        contenedorResenas.innerHTML = "";
        reseñasGlobales.forEach(resena => {
            const div = document.createElement('div');
            div.className = "tarjeta-resena";
            div.style.cursor = "pointer";
            div.innerHTML = `
                <div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:15px;">
                        <span style="font-size: 0.85rem; color: white; background: var(--terracotta); padding: 5px 12px; border-radius: 15px; font-weight:bold;">${resena.lugar}</span>
                        <span style="color: #F5A623;">${resena.estrellas}</span>
                    </div>
                    <p style="font-weight: 600; margin-bottom: 20px;">"${resena.texto}"</p>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; border-top: 1px solid var(--beige-linen); padding-top: 15px;">
                    <div style="display:flex; align-items:center; gap: 10px;">
                        <div style="width:30px; height:30px; border-radius:50%; background:var(--gray); display:flex; justify-content:center; align-items:center; color:white; font-size:0.8rem;">${resena.usuario.charAt(0)}</div>
                        <p style="font-size: 0.85rem; font-weight:bold;">${resena.usuario}</p>
                    </div>
                    <span style="font-size: 0.8rem; color: var(--mine-shaft);">💬 ${resena.comentarios.length} comentarios</span>
                </div>
            `;
            div.addEventListener('click', () => abrirModalComentarios(resena.id));
            contenedorResenas.appendChild(div);
        });
    }

    function abrirModalComentarios(id) {
        resenaActivaId = id;
        const resena = reseñasGlobales.find(r => r.id === id);
        document.getElementById('modal-resena-autor').textContent = resena.usuario;
        document.getElementById('modal-resena-texto').textContent = `"${resena.texto}"`;
        renderizarListaComentarios();
        modalComentarios.classList.remove('oculto');
    }

    function renderizarListaComentarios() {
        const resena = reseñasGlobales.find(r => r.id === resenaActivaId);
        const contenedorList = document.getElementById('contenedor-lista-comentarios');
        document.getElementById('modal-resena-count').textContent = resena.comentarios.length;
        
        if(resena.comentarios.length === 0) {
            contenedorList.innerHTML = "<p style='font-size: 0.85rem; color: var(--gray);'>Sé el primero en comentar esta reseña.</p>";
            return;
        }

        contenedorList.innerHTML = "";
        resena.comentarios.forEach(com => {
            contenedorList.innerHTML += `
                <div style="margin-bottom: 10px; border-bottom: 1px solid var(--silver); padding-bottom: 10px;">
                    <strong style="font-size: 0.85rem;">${com.user}</strong>
                    <p style="font-size: 0.9rem; margin-top: 5px;">${com.text}</p>
                </div>
            `;
        });
        contenedorList.scrollTop = contenedorList.scrollHeight;
    }

    document.getElementById('formulario-nuevo-comentario').addEventListener('submit', (e) => {
        e.preventDefault();
        const inputComentario = document.getElementById('input-nuevo-comentario');
        const resena = reseñasGlobales.find(r => r.id === resenaActivaId);
        resena.comentarios.push({ user: usuarioActual.nombre, text: inputComentario.value.trim() });
        inputComentario.value = "";
        
        usuarioActual.xp += 10; // Dar XP por comentar
        actualizarDatosEnPantalla();
        
        renderizarListaComentarios();
        renderizarResenas();
    });

    document.getElementById('cerrar-modal-comentarios').addEventListener('click', () => modalComentarios.classList.add('oculto'));

    // Guardar Nueva Reseña
    const estrellasSpans = document.querySelectorAll('.estrellas-interactivas span');
    const inputValorEstrellas = document.getElementById('valor-estrellas');

    estrellasSpans.forEach(estrella => {
        estrella.addEventListener('click', function() {
            let valor = this.getAttribute('data-valor');
            inputValorEstrellas.value = valor;
            estrellasSpans.forEach(s => s.getAttribute('data-valor') <= valor ? s.classList.add('activa') : s.classList.remove('activa'));
        });
    });

    document.getElementById('formulario-resena').addEventListener('submit', (e) => {
        e.preventDefault();
        const valorEstrellas = parseInt(inputValorEstrellas.value);
        if(valorEstrellas === 0) return alert("Selecciona una calificación.");

        reseñasGlobales.unshift({
            id: Date.now(),
            lugar: document.getElementById('lugar-resena').value,
            usuario: usuarioActual.nombre,
            texto: document.getElementById('texto-resena').value,
            estrellas: "★".repeat(valorEstrellas) + "☆".repeat(5 - valorEstrellas),
            comentarios: []
        });

        // Actualizar estadísticas de perfil
        usuarioActual.reseñasHechas += 1;
        usuarioActual.xp += 50; 
        actualizarDatosEnPantalla();

        document.getElementById('formulario-resena').reset();
        estrellasSpans.forEach(s => s.classList.remove('activa'));
        inputValorEstrellas.value = "0";
        renderizarResenas();
        alert("¡Tu experiencia ha sido publicada (+50 XP)!");
        document.querySelector('[data-target="sec-ver-resenas"]').click();
    });

    renderizarResenas();

    // --- 5. PERFIL (EDICIÓN) ---
    const vistaPerfil = document.getElementById('perfil-vista');
    const edicionPerfil = document.getElementById('perfil-edicion');

    document.getElementById('btn-editar-perfil').addEventListener('click', () => {
        document.getElementById('edit-nombre').value = usuarioActual.nombre;
        document.getElementById('edit-correo').value = usuarioActual.correo;
        vistaPerfil.classList.add('oculto');
        edicionPerfil.classList.remove('oculto');
    });

    document.getElementById('btn-cancelar-edicion').addEventListener('click', () => {
        edicionPerfil.classList.add('oculto');
        vistaPerfil.classList.remove('oculto');
    });

    document.getElementById('formulario-editar-perfil').addEventListener('submit', (e) => {
        e.preventDefault();
        usuarioActual.nombre = document.getElementById('edit-nombre').value;
        usuarioActual.correo = document.getElementById('edit-correo').value;
        actualizarDatosEnPantalla();
        edicionPerfil.classList.add('oculto');
        vistaPerfil.classList.remove('oculto');
    });

    // --- 6. CHATBOT BÁSICO ---
    document.getElementById('formulario-chat').addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('input-chat');
        const chatMensajes = document.getElementById('chat-mensajes');
        chatMensajes.innerHTML += `<div class="mensaje usuario">${input.value}</div>`;
        input.value = "";
        chatMensajes.scrollTop = chatMensajes.scrollHeight;
        setTimeout(() => {
            chatMensajes.innerHTML += `<div class="mensaje bot">¡Esa es una gran pregunta! Recuerda que puedes buscar esa cultura directamente en la pestaña "Explorar" usando la nueva barra de búsqueda.</div>`;
            chatMensajes.scrollTop = chatMensajes.scrollHeight;
        }, 1000);
    });

    const modalAyuda = document.getElementById('modal-ayuda');
    
    document.getElementById('btn-ayuda-flotante').addEventListener('click', () => {
        modalAyuda.classList.remove('oculto');
    });
    
    document.getElementById('cerrar-modal-ayuda').addEventListener('click', () => {
        modalAyuda.classList.add('oculto');
    });
    
});