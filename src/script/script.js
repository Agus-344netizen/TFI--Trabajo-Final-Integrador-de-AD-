function changeContent(section) {
    const content = document.getElementById('dynamic-content');
    content.style.color = '#1a73e8';
    content.style.transition = 'color 0.3s';
    setTimeout(() => {
        content.style.color = '#222';
    }, 300);
    if (section === 'definicion') {
        content.textContent = 'La ciberseguridad es el conjunto de prácticas y tecnologías diseñadas para proteger sistemas, redes y datos de ataques, daños o accesos no autorizados.';
    } else if (section === 'consejos') {
        content.textContent = 'Consejos: Usa contraseñas fuertes, actualiza tus dispositivos, no compartas información sensible y ten cuidado con correos sospechosos.';
    } else if (section === 'amenazas') {
        content.textContent = 'Amenazas comunes: malware, phishing, ransomware, ataques de ingeniería social y robo de identidad.';
    } else if (section === 'lenguajes') {
        content.innerHTML = `<b>Python</b><br>
        Python es un lenguaje de programación muy popular por su sintaxis sencilla y clara. Es ampliamente utilizado en inteligencia artificial, análisis de datos y desarrollo web. Su comunidad es muy activa y ofrece gran cantidad de recursos y librerías. Además, es ideal para principiantes y profesionales por igual.<br><br>
        <b>JavaScript</b><br>
        JavaScript es el lenguaje principal para el desarrollo web interactivo. Permite crear páginas dinámicas y aplicaciones modernas en navegadores. Es versátil, ya que también se usa en servidores con Node.js. Su ecosistema incluye frameworks como React, Angular y Vue.<br><br>
        <b>Java</b><br>
        Java es conocido por su robustez y portabilidad. Se utiliza en aplicaciones empresariales, móviles (Android) y sistemas integrados. Su sintaxis es estricta y orientada a objetos, lo que facilita el mantenimiento de grandes proyectos. Es uno de los lenguajes más demandados en el mundo laboral.`;
    } else if (section === 'programas') {
        content.innerHTML = `<b>Visual Studio Code</b>: Editor de código ligero y potente, compatible con muchos lenguajes y extensiones.<br><br>
        <b>PyCharm</b>: Entorno especializado para Python, con herramientas avanzadas de depuración y gestión de proyectos.<br><br>
        <b>Eclipse</b>: IDE muy usado para Java y otros lenguajes, ideal para proyectos grandes y desarrollo empresarial.<br><br>
        <b>Atom</b>: Editor de texto personalizable, de código abierto, con integración para desarrollo web.<br><br>
        <b>NetBeans</b>: IDE gratuito para Java, PHP y otros lenguajes, con soporte para desarrollo de aplicaciones complejas.`;
    } else if (section === 'definiciones') {
        content.innerHTML = `<b>Firewall</b><br>
        Un firewall es un sistema de seguridad que controla el tráfico de red, permitiendo o bloqueando el acceso según reglas definidas. Protege los dispositivos y redes de accesos no autorizados y ataques externos. Puede ser hardware, software o una combinación de ambos. Los firewalls modernos incluyen funciones avanzadas como filtrado de contenido y detección de intrusos.<br><br>
        <b>API</b><br>
        Una API (Interfaz de Programación de Aplicaciones) es un conjunto de reglas y definiciones que permite la comunicación entre diferentes programas. Facilita la integración de servicios y el desarrollo de aplicaciones modulares. Las APIs pueden ser públicas o privadas, y son esenciales en el desarrollo moderno de software.<br><br>
        <b>Servidor</b><br>
        Un servidor es un equipo o programa que proporciona servicios, recursos o datos a otros dispositivos llamados clientes. Puede alojar páginas web, gestionar bases de datos o manejar correos electrónicos. Los servidores pueden ser físicos o virtuales, y su funcionamiento es clave en la infraestructura de internet.<br><br>
        <b>Base de datos</b><br>
        Una base de datos es un sistema organizado para almacenar, gestionar y recuperar información de manera eficiente. Permite el acceso concurrente y seguro a grandes volúmenes de datos. Existen diferentes tipos, como relacionales, NoSQL y orientadas a objetos, cada una con sus ventajas y usos específicos.<br><br>
        <b>Depuración</b><br>
        La depuración es el proceso de identificar y corregir errores en el código de un programa. Utiliza herramientas y técnicas para analizar el comportamiento del software y mejorar su funcionamiento. Es fundamental para garantizar la calidad y seguridad de las aplicaciones antes de su lanzamiento.`;
    } else {
        content.textContent = 'La ciberseguridad protege sistemas, redes y datos de ataques digitales. Explora las secciones para aprender más.';
    }
    // Scroll al texto dinámico, con un offset extra hacia arriba
    const yOffset = -60; // píxeles extra hacia arriba
    const y = content.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
}