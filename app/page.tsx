'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  Zap, 
  Laptop, 
  Server,
  Globe,
  ShoppingCart,
  Code,
  Users,
  Rocket,
  MessageCircle,
  Shield,
  Clock,
  CreditCard,
  HelpCircle
} from 'lucide-react';

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Números de WhatsApp con mensajes personalizados
  const whatsappNumber = "573224498470"; // Cámbialo por tu número real
  
  // Mensajes personalizados por producto
  const whatsappGeneral = `https://wa.me/${whatsappNumber}?text=Hola%20Kodigma%2C%20quiero%20informaci%C3%B3n%20sobre%20sus%20servicios`;
  const whatsappManager = `https://wa.me/${whatsappNumber}?text=Hola%2C%20quiero%20el%20plan%20Manager%20Pro%20de%20%24199.900%20COP`;
  const whatsappCore = `https://wa.me/${whatsappNumber}?text=Hola%2C%20me%20interesa%20la%20asesor%C3%ADa%20para%20CorePOS%20Profesional%20de%20%24399.000%20COP`;
  const whatsappWeb = `https://wa.me/${whatsappNumber}?text=Hola%2C%20necesito%20una%20p%C3%A1gina%20web%20para%20mi%20negocio`;

  // Características reales de Manager Pro
  const managerProFeatures = [
    "Licencia de por vida para 1 PC",
    "Sin mensualidades ni cobros ocultos",
    "Gestión de ventas, clientes y productos",
    "Tickets profesionales básicos",
    "Dashboard con gráficas simples",
    "Historial completo de ventas",
    "Soporte por WhatsApp en horario comercial"
  ];

  // Características reales de CorePOS
  const corePosFeatures = [
    "Licencia de por vida para 1 PC (ampliable)",
    "Ventas ilimitadas",
    "Tickets personalizables con logo",
    "Reportes avanzados + exportación a Excel",
    "3 niveles de usuario: admin, vendedor, cajero",
    "IVA configurable por producto",
    "Instalación remota incluida",
    "Capacitación básica por WhatsApp",
    "Base de datos local (SQLite)",
    "Soporte prioritario 7 días"
  ];

  return (
    <main className="min-h-screen bg-[#0B0E14]">
      {/* Navegación */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled ? 'bg-[#0B0E14]/95 backdrop-blur-xl py-3 shadow-lg shadow-[#00F0FF]/5' : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          {/* Logo */}
          <motion.div 
            className="text-2xl md:text-3xl font-rajdhani font-bold"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-[#00F0FF] relative">
              KODIGMA
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-[#00F0FF] to-transparent"></span>
            </span>
          </motion.div>
          
          {/* Menú */}
          <div className="hidden md:flex space-x-8">
            {[
              { name: 'Inicio', href: '#' },
              { name: 'Servicios', href: '#servicios' },
              { name: 'Productos', href: '#productos' },
              { name: 'Preguntas', href: '#faq' },
              { name: 'Contacto', href: '#contacto' }
            ].map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                className="text-[#A0A8B9] hover:text-[#00F0FF] transition-colors relative group"
                whileHover={{ y: -2 }}
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#00F0FF] group-hover:w-full transition-all duration-300"></span>
              </motion.a>
            ))}
          </div>

          {/* WhatsApp móvil */}
          <a 
            href={whatsappGeneral}
            target="_blank"
            rel="noopener noreferrer"
            className="md:hidden bg-[#00F0FF] text-[#0B0E14] p-2 rounded-full"
          >
            <MessageCircle className="w-5 h-5" />
          </a>
        </div>
      </motion.nav>

      {/* HERO SECTION */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Fondo */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#00F0FF]/10 via-transparent to-[#00F0FF]/10"></div>
          <motion.div 
            className="absolute top-20 left-10 w-72 h-72 bg-[#00F0FF] rounded-full filter blur-[120px] opacity-20"
            animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
            transition={{ duration: 15, repeat: Infinity }}
          />
          <motion.div 
            className="absolute bottom-20 right-10 w-72 h-72 bg-[#00F0FF] rounded-full filter blur-[120px] opacity-20"
            animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
            transition={{ duration: 15, repeat: Infinity }}
          />
        </div>

        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Título */}
            <motion.h1 
              className="text-6xl md:text-8xl font-rajdhani font-bold mb-6"
              animate={{ textShadow: ["0 0 20px rgba(0,240,255,0.3)", "0 0 40px rgba(0,240,255,0.5)", "0 0 20px rgba(0,240,255,0.3)"] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <span className="text-white relative">
                <span className="absolute -inset-1 bg-[#00F0FF]/20 blur-xl rounded-lg"></span>
                <span className="relative text-[#00F0FF]">{'<'}</span>
                KODIGMA
                <span className="relative text-[#00F0FF]">{'/>'}</span>
              </span>
            </motion.h1>
            
            <motion.div 
              className="w-24 h-1 bg-[#00F0FF] mx-auto my-8 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: "6rem" }}
              transition={{ duration: 1, delay: 0.5 }}
            />
            
            <motion.p 
              className="text-2xl md:text-4xl font-rajdhani text-white mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
            >
              Software colombiano para negocios reales
            </motion.p>
            
            <motion.p 
              className="text-xl text-[#A0A8B9] max-w-3xl mx-auto mb-12 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
            >
              Desarrollamos soluciones que realmente funcionan para tu negocio.  
              <span className="block text-[#00F0FF] mt-2">Sin promesas falsas. Con resultados reales.</span>
            </motion.p>
            
            <motion.div 
              className="flex flex-col md:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2 }}
            >
              <motion.a 
                href="#productos" 
                className="group relative px-8 py-4 bg-[#00F0FF] text-[#0B0E14] font-rajdhani font-semibold rounded-lg overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10">VER PRODUCTOS</span>
                <motion.div 
                  className="absolute inset-0 bg-white"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.5 }}
                />
              </motion.a>
              
              <motion.a 
                href={whatsappGeneral} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group relative px-8 py-4 border-2 border-[#00F0FF] text-[#00F0FF] font-rajdhani font-semibold rounded-lg overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <MessageCircle className="w-5 h-5 text-[#00F0FF]" />
                  HABLEMOS SIN COMPROMISO
                </span>
              </motion.a>
            </motion.div>

            {/* Estadísticas */}
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2.5 }}
            >
              {[
                { number: "50+", label: "Negocios confían" },
                { number: "4.8", label: "Calificación ★" },
                { number: "24/7", label: "Soporte real" },
                { number: "100%", label: "Garantía" }
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-2xl font-rajdhani font-bold text-[#00F0FF]">{stat.number}</div>
                  <div className="text-xs text-[#A0A8B9]">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SERVICIOS DIGITALES */}
      <section id="servicios" className="py-24 bg-[#14181F]">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-rajdhani font-bold mb-4">
              <span className="text-[#00F0FF]">LO QUE REALMENTE HACEMOS</span>
            </h2>
            <p className="text-[#A0A8B9] text-lg max-w-2xl mx-auto">
              Soluciones a medida, sin sobrepromesas. Tecnología que realmente funciona.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                title: "Landing Pages", 
                desc: "Sitios profesionales que convierten visitantes en clientes.", 
                icon: Globe,
                features: ["Diseño responsivo", "Optimización SEO", "Formularios de contacto"],
                link: whatsappWeb
              },
              { 
                title: "Sitios Web", 
                desc: "Páginas corporativas y portafolios profesionales.", 
                icon: Laptop,
                features: ["Panel administrativo", "Actualización fácil", "Hosting incluido"],
                link: whatsappWeb
              },
              { 
                title: "E-commerce", 
                desc: "Tiendas virtuales funcionales con pasarelas de pago.", 
                icon: ShoppingCart,
                features: ["Carrito de compras", "MercadoPago/EPayco", "Gestión de productos"],
                link: whatsappWeb
              },
              { 
                title: "Software a Medida", 
                desc: "Soluciones específicas para problemas reales de tu negocio.", 
                icon: Code,
                features: ["Análisis previo", "Desarrollo a tu medida", "Soporte continuo"],
                link: whatsappGeneral
              }
            ].map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group relative bg-[#0B0E14] p-8 rounded-2xl border border-[#00F0FF]/10 hover:border-[#00F0FF]/30 transition-all duration-300"
                >
                  {/* Icono con glow - TODOS EN CIAN */}
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-[#00F0FF] blur-xl opacity-0 group-hover:opacity-20 transition-opacity rounded-full"></div>
                    <Icon className="w-12 h-12 text-[#00F0FF] relative z-10" />
                  </div>
                  
                  <h3 className="text-2xl font-rajdhani font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-[#A0A8B9] text-sm mb-4">{service.desc}</p>
                  
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-[#A0A8B9]">
                        <CheckCircle className="w-3 h-3 text-[#00F0FF]" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-[#00F0FF]/10">
                    <a 
                      href={service.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#00F0FF] text-sm font-semibold hover:underline inline-flex items-center gap-1"
                    >
                      Consultar <span>→</span>
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SISTEMAS POS */}
      <section id="productos" className="py-24 relative">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-rajdhani font-bold mb-4">
              SISTEMAS DE PUNTO DE VENTA
            </h2>
            <p className="text-[#A0A8B9] text-lg max-w-2xl mx-auto">
              Dos opciones reales para diferentes necesidades. Lo que ves es lo que pagas.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Manager Pro */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group relative bg-[#14181F] rounded-3xl p-8 border border-[#00F0FF]/10 hover:border-[#00F0FF]/30 transition-all duration-500"
            >
              <div className="absolute -top-3 left-6 bg-[#14181F] px-4 py-1 rounded-full border border-[#00F0FF]/30 text-xs text-[#00F0FF]">
                Ideal para empezar
              </div>

              <div className="text-center mb-8">
                <div className="w-20 h-20 mx-auto bg-[#0B0E14] rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Laptop className="w-10 h-10 text-[#00F0FF]" />
                </div>
                <h3 className="text-3xl font-rajdhani font-bold text-white mb-2">Manager Pro</h3>
                <p className="text-[#00F0FF] text-sm">Sistema de Punto de Venta</p>
              </div>

              <div className="space-y-4 mb-8">
                {managerProFeatures.map((feature, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-[#00F0FF] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#A0A8B9]">{feature}</span>
                  </motion.div>
                ))}
              </div>

              {/* Garantía */}
              <div className="bg-[#0B0E14] p-4 rounded-xl mb-6">
                <p className="text-sm flex items-center gap-2 text-[#A0A8B9]">
                  <Shield className="w-4 h-4 text-[#00F0FF]" />
                  <span className="font-bold text-[#00F0FF]">Garantía real:</span>
                  Soporte por WhatsApp para instalación
                </p>
              </div>

              <div className="text-center mb-6">
                <div className="text-4xl font-rajdhani font-bold text-[#00F0FF]">$199.900</div>
                <div className="text-sm text-[#A0A8B9]">
                  <span className="text-white font-bold text-base">pago único</span> · licencia de por vida
                </div>
                <p className="text-xs text-[#00F0FF] mt-1">El software es tuyo para siempre</p>
              </div>

              <a 
                href={whatsappManager} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full bg-[#00F0FF] text-[#0B0E14] font-rajdhani font-semibold py-4 rounded-xl hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-all inline-block text-center"
              >
                COMPRAR AHORA
              </a>


            </motion.div>

            {/* CorePOS Profesional */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group relative bg-gradient-to-b from-[#14181F] to-[#0B0E14] rounded-3xl p-8 border-2 border-[#00F0FF]/30 hover:border-[#00F0FF] transition-all duration-500"
            >
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#00F0FF] text-[#0B0E14] px-6 py-2 rounded-full text-sm font-bold shadow-lg shadow-[#00F0FF]/20">
                MÁS VENDIDO
              </div>

              <div className="text-center mb-8 mt-4">
                <div className="w-20 h-20 mx-auto bg-[#0B0E14] rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Server className="w-10 h-10 text-[#00F0FF]" />
                </div>
                <h3 className="text-3xl font-rajdhani font-bold text-white mb-2">CorePOS Profesional</h3>
                <p className="text-[#00F0FF] text-sm">Sistema avanzado para empresas</p>
              </div>

              <div className="space-y-4 mb-8">
                {corePosFeatures.map((feature, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <Zap className="w-5 h-5 text-[#00F0FF] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#A0A8B9]">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <div className="bg-gradient-to-r from-[#00F0FF]/10 to-[#00F0FF]/10 p-4 rounded-xl mb-6">
                <p className="text-sm text-center flex items-center justify-center gap-2">
                  <Clock className="w-4 h-4 text-[#00F0FF]" />
                  <span className="text-white">Instalación sin costo por tiempo limitado</span>
                </p>
              </div>

              <div className="text-center mb-2">
                <div className="text-5xl font-rajdhani font-bold text-[#00F0FF]">$399.000</div>
                <div className="text-sm text-[#A0A8B9]">
                  <span className="text-white font-bold text-base">pago único</span> · licencia de por vida
                </div>
                <p className="text-xs text-[#00F0FF] mt-1">El software es tuyo para siempre</p>
              </div>
              
              <p className="text-xs text-[#A0A8B9] text-center mb-6">
                Menos de $1.100 por día en el primer año
              </p>

              <a 
                href={whatsappCore} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full bg-gradient-to-r from-[#00F0FF] to-[#00F0FF] text-[#0B0E14] font-rajdhani font-semibold py-4 rounded-xl hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-all inline-block text-center"
              >
                SOLICITAR INFORMACIÓN
              </a>

              <div className="mt-4 text-center">
                <p className="text-xs text-[#A0A8B9] flex items-center justify-center gap-2">
                  <Shield className="w-3 h-3 text-[#00F0FF]" /> Instalación remota incluida
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PREGUNTAS FRECUENTES */}
      <section id="faq" className="py-24 bg-[#14181F]">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-rajdhani font-bold mb-4 text-[#00F0FF]">
              RESPUESTAS HONESTAS
            </h2>
            <p className="text-[#A0A8B9]">
              Lo que siempre quisiste preguntar sobre nuestro software
            </p>
          </motion.div>

          <div className="space-y-4">
            {[
              {
                q: "¿Realmente es pago único o hay mensualidades después?",
                a: "Pago único 100% real. No hay mensualidades, no hay cobros ocultos. Pagas una vez y usas el software de por vida."
              },
              {
                q: "¿Puedo usar el software en varias computadoras?",
                a: "Manager Pro: licencia para 1 PC. CorePOS: licencia para 1 PC con posibilidad de ampliación. Pregunta por nuestros planes multisede."
              },
              {
                q: "¿Qué pasa si el programa no me abre o tengo problemas?",
                a: "Te conectamos por AnyDesk y lo solucionamos. Incluido en el precio. No te dejamos solo."
              },
              {
                q: "¿Cómo recibo el software después de pagar?",
                a: "Te enviamos un link de descarga y acceso al área de clientes. Si necesitas ayuda con la instalación, te guiamos por WhatsApp."
              },
              {
                q: "¿Puedo personalizar los tickets con mi logo?",
                a: "En Manager Pro los tickets son básicos. En CorePOS puedes personalizarlos completamente con tu logo y diseño."
              }
            ].map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-[#0B0E14] rounded-xl border border-[#00F0FF]/10 overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-[#00F0FF]/5 transition-colors"
                >
                  <span className="font-rajdhani font-semibold text-white">{faq.q}</span>
                  <HelpCircle className={`w-5 h-5 text-[#00F0FF] transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {activeFaq === idx && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="px-6 pb-4 text-[#A0A8B9] text-sm border-t border-[#00F0FF]/10 pt-4"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="py-24 relative">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-rajdhani font-bold mb-4 text-[#00F0FF]">
              ¿HABLAMOS SIN COMPROMISO?
            </h2>
            <p className="text-[#A0A8B9] text-lg mb-8">
              Cuéntanos qué necesitas y te aconsejamos la mejor opción. Sin presión, sin letra pequeña.
            </p>

            <div className="bg-gradient-to-b from-[#14181F] to-[#0B0E14] rounded-3xl p-8 md:p-12 border border-[#00F0FF]/20">
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="text-left">
                  <h3 className="text-xl font-rajdhani font-bold text-[#00F0FF] mb-4">Respuesta rápida</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-sm text-[#A0A8B9]">
                      <Clock className="w-4 h-4 text-[#00F0FF]" />
                      Respondemos en máximo 15 minutos
                    </li>
                    <li className="flex items-center gap-3 text-sm text-[#A0A8B9]">
                      <MessageCircle className="w-4 h-4 text-[#00F0FF]" />
                      WhatsApp directo con desarrolladores
                    </li>
                    <li className="flex items-center gap-3 text-sm text-[#A0A8B9]">
                      <Shield className="w-4 h-4 text-[#00F0FF]" />
                      Asesoría real, no vendedores
                    </li>
                  </ul>
                </div>
                
                <div className="text-left">
                  <h3 className="text-xl font-rajdhani font-bold text-[#00F0FF] mb-4">Horarios</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-sm text-[#A0A8B9]">
                      <span className="w-20">Lunes a Vie</span>
                      <span className="text-white">8:00 AM - 6:00 PM</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm text-[#A0A8B9]">
                      <span className="w-20">Sábados</span>
                      <span className="text-white">9:00 AM - 1:00 PM</span>
                    </li>
                  </ul>
                </div>
              </div>

              <a 
                href={whatsappGeneral} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center justify-center gap-3 bg-[#00F0FF] text-[#0B0E14] font-rajdhani font-semibold px-10 py-5 rounded-xl hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-all text-xl w-full md:w-auto"
              >
                <MessageCircle className="w-6 h-6 text-[#0B0E14]" />
                INICIAR CONVERSACIÓN
              </a>

              <p className="text-xs text-[#A0A8B9] mt-6">
                No hacemos spam, no compartimos tus datos, no te presionamos para comprar.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#14181F] py-8 border-t border-[#00F0FF]/10">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="text-2xl font-rajdhani font-bold mb-4">
              <span className="text-[#00F0FF]">KODIGMA</span>
            </div>
            <p className="text-sm text-[#A0A8B9] max-w-2xl mx-auto mb-6">
              Software colombiano con precios claros y soporte real. 
              Desarrollamos soluciones que realmente funcionan para tu negocio.
            </p>
            <div className="flex justify-center gap-6 mb-6">
              <a href="#" className="text-[#A0A8B9] hover:text-[#00F0FF] transition-colors">Facebook</a>
              <a href="#" className="text-[#A0A8B9] hover:text-[#00F0FF] transition-colors">Instagram</a>
              <a href="#" className="text-[#A0A8B9] hover:text-[#00F0FF] transition-colors">TikTok</a>
            </div>
            <p className="text-xs text-[#A0A8B9]">
              © 2026 Kodigma. Todos los derechos reservados. 
              <span className="block mt-2">Lo que ofrecemos es lo que entregamos. Sin letra pequeña.</span>
            </p>
          </div>
        </div>
      </footer>

      {/* WhatsApp flotante */}
      <motion.a 
        href={whatsappGeneral}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#00F0FF] text-[#0B0E14] p-4 rounded-full shadow-lg hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-all z-50 group"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[#14181F] text-white px-3 py-1.5 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          ¿En qué te ayudo?
        </span>
      </motion.a>
    </main>
  );
}