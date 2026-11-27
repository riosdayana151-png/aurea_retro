
const catalog = [
    {
        id: 'anillo',
        name: 'Anillo Camafeo',
        cat: 'Anillos',
        price: 285000,
        short: 'Romance en filigrana',
        description: 'Anillo de inspiración victoriana con camafeo central, detalles ornamentales y acabado dorado envejecido. Una pieza elegante que evoca recuerdos y tradiciones.',
        detail: 'Ideal para regalar en una ocasión especial o para complementar un estilo clásico.',
        position: '13% 69%'
    },
    {
        id: 'collar',
        name: 'Collar Époque',
        cat: 'Collares',
        price: 420000,
        short: 'El encanto de las perlas',
        description: 'Collar de perlas de inspiración antigua con un broche decorativo en tono dorado. Una combinación de elegancia, delicadeza y carácter atemporal.',
        detail: 'Perfecto para celebraciones, eventos y conjuntos sofisticados.',
        position: '37% 69%'
    },
    {
        id: 'pulsera',
        name: 'Pulsera Aurora',
        cat: 'Pulseras',
        price: 310000,
        short: 'Delicadeza en cada eslabón',
        description: 'Pulsera dorada con eslabones ornamentales y detalles cálidos de inspiración vintage. Diseñada para destacar con sutileza.',
        detail: 'Combina con otras piezas doradas o puede llevarse sola.',
        position: '63% 69%'
    },
    {
        id: 'arete',
        name: 'Aretes Celestina',
        cat: 'Aretes',
        price: 195000,
        short: 'Luz de otro tiempo',
        description: 'Aretes colgantes con filigrana dorada y perlas, inspirados en la joyería romántica de otras épocas.',
        detail: 'Una opción delicada para ocasiones especiales o para dar luz a un look diario.',
        position: '87% 69%'
    }
];

// ==========================================
// 1. VARIABLES GENERALES
// ==========================================

let cart = JSON.parse(localStorage.getItem('aurea_cart') || '[]');

let favs = JSON.parse(localStorage.getItem('aurea_favs') || '[]');

let current = 'inicio';

const shade = document.getElementById('shade');
const content = document.getElementById('content');
const heading = document.getElementById('heading');

// ==========================================
// 2. FORMATO DE PRECIOS
// ==========================================

const money = n => '$ ' + n.toLocaleString('es-CO') + ' COP';

// ==========================================
// 3. GUARDAR DATOS
// ==========================================

function persist() {
    localStorage.setItem('aurea_cart', JSON.stringify(cart));
    localStorage.setItem('aurea_favs', JSON.stringify(favs));
}

// ==========================================
// 4. ABRIR Y CERRAR VENTANAS
// ==========================================

function open(title, html, key) {
    current = key;
    heading.textContent = title;
    content.innerHTML = html;
    content.scrollTop = 0;
    shade.classList.add('open');
}

function close() {
    shade.classList.remove('open');
}

document.getElementById('close').addEventListener('click', close);

shade.addEventListener('click', e => {
    if (e.target === shade) {
        close();
    }
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        close();
    }
});

// ==========================================
// 5. CREAR TARJETAS DE PRODUCTOS
// ==========================================

function card(p) {
    return `
        <article class="tile">

            <div class="pill">✦ ${p.cat}</div>

            <h3>${p.name}</h3>

            <div class="muted">${p.short}</div>

            <p class="price">${money(p.price)}</p>

            <div class="actions">

                <button class="btn" onclick="show('${p.id}')">
                    Ver información
                </button>

                <button class="btn alt" onclick="add('${p.id}')">
                    Añadir al carrito
                </button>

                <button class="btn" onclick="fav('${p.id}')">
                    ${favs.includes(p.id) ? '♥' : '♡'}
                </button>

            </div>

        </article>
    `;
}

// ==========================================
// 6. MOSTRAR LISTADO DE PRODUCTOS
// ==========================================

function listing(arr) {
    return arr.length
        ? `
            <div class="grid">
                ${arr.map(card).join('')}
            </div>
          `
        : `
            <div class="empty">

                <p>Todavía no hay joyas en esta sección.</p>

                <button class="btn" onclick="show('joyas')">
                    Explorar joyas
                </button>

            </div>
          `;
}

// ==========================================
// 7. AÑADIR AL CARRITO
// ==========================================

function add(id) {
    cart.push(id);
    persist();
    show('carrito');
}

// ==========================================
// 8. AGREGAR O QUITAR FAVORITOS
// ==========================================

function fav(id) {
    favs = favs.includes(id)
        ? favs.filter(x => x !== id)
        : [...favs, id];

    persist();
    show('favoritos');
}

// ==========================================
// 9. ELIMINAR PRODUCTOS DEL CARRITO
// ==========================================

function removeItem(id) {
    const i = cart.indexOf(id);

    if (i >= 0) {
        cart.splice(i, 1);
    }

    persist();
    show('carrito');
}

// ==========================================
// 10. MOSTRAR SECCIONES DE LA PÁGINA
// ==========================================

function show(key) {

    let p = catalog.find(x => x.id === key);

    // INFORMACIÓN DE UN PRODUCTO

    if (p) {
        open(
            p.name,
            `
                <div class="detail">

                    <div
                        class="detail-image"
                        style="background-position:${p.position}">
                    </div>

                    <div>

                        <div class="pill">
                            Colección ${p.cat}
                        </div>

                        <p class="muted">${p.short}</p>

                        <p>${p.description}</p>

                        <p>${p.detail}</p>

                        <p class="price">${money(p.price)}</p>

                        <div class="actions">

                            <button
                                class="btn"
                                onclick="add('${p.id}')">
                                Añadir al carrito
                            </button>

                            <button
                                class="btn alt"
                                onclick="fav('${p.id}')">

                                ${
                                    favs.includes(p.id)
                                        ? '♥ Quitar favorito'
                                        : '♡ Guardar favorito'
                                }

                            </button>

                        </div>

                    </div>

                </div>
            `,
            key
        );

        return;
    }

    // CATEGORÍAS

    const cats = {
        anillos: 'Anillos',
        collares: 'Collares',
        pulseras: 'Pulseras',
        aretes: 'Aretes'
    };

    if (cats[key]) {
        open(
            cats[key],
            `
                <p>
                    Conoce nuestra selección de
                    ${cats[key].toLowerCase()}
                    de inspiración vintage.
                </p>

                ${
                    listing(
                        catalog.filter(x => x.cat === cats[key])
                    )
                }
            `,
            key
        );

        return;
    }

    // SECCIONES PRINCIPALES

    switch (key) {

        // INICIO

        case 'inicio':

            open(
                'Bienvenida a AUREA JOYAS',
                `
                    <p>
                        En nuestra boutique celebramos las joyas
                        con historia: piezas de inspiración vintage,
                        detalles delicados y elegancia que permanece
                        en el tiempo.
                    </p>

                    <p>
                        Explora las colecciones, conoce cada joya
                        y guarda tus favoritas.
                    </p>

                    <button
                        class="btn"
                        onclick="show('colecciones')">
                        Descubrir colección
                    </button>
                `,
                'inicio'
            );

            break;

        // COLECCIONES

        case 'colecciones':

            open(
                'El joyero de AUREA',
                `
                    <p>
                        Cuatro universos para descubrir:
                        anillos, collares, pulseras y aretes.
                    </p>

                    <div>
                        ${
                            Object.keys(cats).map(k => `
                                <button
                                    class="tag"
                                    onclick="show('${k}')">
                                    ${cats[k]}
                                </button>
                            `).join('')
                        }
                    </div>

                    ${listing(catalog)}
                `,
                key
            );

            break;

        // JOYAS

        case 'joyas':

            open(
                'Piezas para atesorar',
                `
                    <p>
                        Explora nuestras piezas con precios
                        en pesos colombianos.
                    </p>

                    ${listing(catalog)}
                `,
                key
            );

            break;

        // NUESTRA ESENCIA

        case 'esencia':

            open(
                'Nuestra esencia',
                `
                    <p>
                        <em>
                            El pasado inspira, la belleza permanece.
                        </em>
                    </p>

                    <p>
                        En AUREA celebramos la belleza de otras épocas:
                        la delicadeza de una filigrana, el brillo sereno
                        de las perlas y los detalles que despiertan
                        recuerdos.
                    </p>

                    <p>
                        Nuestras joyas de inspiración vintage buscan
                        acompañar historias personales y convertir
                        los momentos especiales en recuerdos para
                        atesorar.
                    </p>

                    <div class="notice">

                        <strong>Nuestra inspiración:</strong>

                        elegancia clásica, romanticismo,
                        artes decorativas y piezas que
                        trascienden tendencias.

                    </div>

                    <button
                        class="btn"
                        onclick="show('joyas')">
                        Conocer nuestras piezas
                    </button>
                `,
                key
            );

            break;

        // CONTACTO

        case 'contacto':

            open(
                'Contacto',
                `
                    <p>
                        ¿Quieres consultar una joya, solicitar
                        información sobre envíos o resolver una duda?
                        Completa este formulario.
                    </p>

                    <form onsubmit="sendContact(event)">

                        <input
                            class="field"
                            name="nombre"
                            placeholder="Nombre completo"
                            required
                        >

                        <input
                            class="field"
                            name="correo"
                            type="email"
                            placeholder="Correo electrónico"
                            required
                        >

                        <select class="field" name="asunto">

                            <option>Información sobre una joya</option>
                            <option>Envíos y entregas</option>
                            <option>Cuidados de las joyas</option>
                            <option>Otra consulta</option>

                        </select>

                        <textarea
                            class="field"
                            name="mensaje"
                            rows="3"
                            placeholder="Escribe tu mensaje"
                            required>
                        </textarea>

                        <button class="btn" type="submit">
                            Preparar consulta
                        </button>

                    </form>

                    <div id="contactStatus" class="status"></div>

                    <p class="foot">
                        Demostración sin servidor:
                        no se envían mensajes automáticamente.
                    </p>
                `,
                key
            );

            break;

        // BUSCAR PRODUCTOS

        case 'buscar':

            open(
                'Buscar joyas',
                `
                    <p>
                        Escribe el nombre o tipo de joya
                        que deseas encontrar.
                    </p>

                    <input
                        class="field"
                        id="query"
                        placeholder="Ej.: perlas, anillos, camafeo"
                        oninput="searchProducts(this.value)"
                    >

                    <div id="results">
                        ${listing(catalog)}
                    </div>
                `,
                key
            );

            break;

        // MI CUENTA

        case 'cuenta':

            open(
                'Mi cuenta',
                `
                    <p>
                        Accede a tu espacio personal de AUREA.
                    </p>

                    <form onsubmit="demoLogin(event)">

                        <input
                            class="field"
                            type="email"
                            placeholder="Correo electrónico"
                            required
                        >

                        <input
                            class="field"
                            type="password"
                            placeholder="Contraseña"
                            required
                        >

                        <button class="btn" type="submit">
                            Iniciar sesión
                        </button>

                    </form>

                    <div id="loginStatus" class="status"></div>

                    <p class="foot">
                        El inicio de sesión es demostrativo.
                        No se almacenan contraseñas ni
                        se crea una cuenta real.
                    </p>
                `,
                key
            );

            break;

        // FAVORITOS

        case 'favoritos':

            open(
                'Mis favoritos',
                `
                    <p>
                        Estas son las piezas que has guardado
                        (${favs.length}).
                    </p>

                    ${
                        listing(
                            catalog.filter(p => favs.includes(p.id))
                        )
                    }
                `,
                key
            );

            break;

        // CARRITO

        case 'carrito': {

            const unique = [...new Set(cart)];

            const total = cart.reduce(
                (s, id) => s + catalog.find(p => p.id === id).price,
                0
            );

            open(
                'Mi carrito',

                cart.length
                    ? `
                        <p>
                            Revisa las piezas seleccionadas
                            antes de continuar.
                        </p>

                        ${
                            unique.map(id => {

                                const p = catalog.find(x => x.id === id);

                                const qty = cart.filter(
                                    x => x === id
                                ).length;

                                return `
                                    <div class="line">

                                        <div>

                                            <strong>${p.name}</strong>

                                            <div class="muted">
                                                Cantidad: ${qty}
                                            </div>

                                        </div>

                                        <div>

                                            <strong>
                                                ${money(qty * p.price)}
                                            </strong>

                                            <button
                                                class="btn"
                                                onclick="removeItem('${id}')">
                                                Quitar uno
                                            </button>

                                        </div>

                                    </div>
                                `;

                            }).join('')
                        }

                        <div class="line">

                            <strong>Total</strong>

                            <strong class="price">
                                ${money(total)}
                            </strong>

                        </div>

                        <button
                            class="btn"
                            onclick="show('pago')">
                            Continuar al pago
                        </button>
                    `
                    : `
                        <div class="empty">

                            <p>Tu carrito está vacío.</p>

                            <button
                                class="btn"
                                onclick="show('joyas')">
                                Ver joyas
                            </button>

                        </div>
                    `,
                key
            );

            break;
        }

        // FINALIZAR COMPRA

        case 'pago':

            open(
                'Finalizar compra',
                `
                    <p>
                        Resumen de compra:

                        <strong>
                            ${
                                money(
                                    cart.reduce(
                                        (s, id) =>
                                            s + catalog.find(
                                                p => p.id === id
                                            ).price,
                                        0
                                    )
                                )
                            }
                        </strong>
                    </p>

                    <div class="notice">
                        Esta es una tienda de demostración.
                        No se procesan pagos ni se solicitan
                        datos bancarios.
                    </div>

                    <button
                        class="btn"
                        onclick="show('carrito')">
                        Volver al carrito
                    </button>
                `,
                key
            );

            break;

        // OPCIÓN PREDETERMINADA

        default:
            show('inicio');
    }
}

// ==========================================
// 11. BUSCADOR DE PRODUCTOS
// ==========================================

function searchProducts(q) {

    q = q.toLocaleLowerCase('es').trim();

    document.getElementById('results').innerHTML = listing(
        catalog.filter(p =>
            (
                p.name + ' ' +
                p.cat + ' ' +
                p.short + ' ' +
                p.description
            )
                .toLocaleLowerCase('es')
                .includes(q)
        )
    );
}

// ==========================================
// 12. FORMULARIO DE CONTACTO
// ==========================================

function sendContact(e) {

    e.preventDefault();

    const d = new FormData(e.target);

    document.getElementById('contactStatus').textContent =
        'Consulta preparada para ' +
        d.get('nombre') +
        '. Esta demostración no la envía; conecta un servicio de correo para recibirla.';
}

// ==========================================
// 13. INICIO DE SESIÓN DEMOSTRATIVO
// ==========================================

function demoLogin(e) {

    e.preventDefault();

    document.getElementById('loginStatus').textContent =
        'Formulario validado. Para ingresar realmente se necesita conectar un sistema de usuarios.';
}

// ==========================================
// 14. ACTIVAR BOTONES INTERACTIVOS
// ==========================================

document.querySelectorAll('.hot').forEach(el => {

    el.addEventListener('click', () => {
        show(el.dataset.action);
    });

});
