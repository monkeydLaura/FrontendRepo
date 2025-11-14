import { useEffect, useState } from 'react';
import { getJuegos, addJuego, updateJuego, deleteJuego, getReseñas } from './api';
import './App.css';

function App() {
  const [juegos, setJuegos] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [plataforma, setPlataforma] = useState('');
  const [puntuacion, setPuntuacion] = useState('');
  const [vista, setVista] = useState('inicio'); //contola que se muestra
  const [submenuAbierto, setSubmenuAbierto] = useState(false);
  const [tipo, setTipo] = useState('');
  const [imagen, setImagen] = useState('');
  const [juegoSeleccionado, setJuegoSeleccionado] =useState(null);
  const [reseñas, setReseñas] = useState([]);
  const [juegoParaReseña, setJuegoParaReseña] = useState(null);
  const [textoReseña, setTextoReseña] = useState('');
  const [reseñaEditando, setReseñaEditando] = useState(null);

  useEffect(() => {
    if (vista === 'reseñas') {
      getReseñas().then((data) => {
        setReseñas(data);
      });
    }
  }, [vista]);

  //Lista local de imagenes de los juegos
  const imagenesJuegos = {
    'minecraft': '/img/minecraft.jpg',
    'gta v': '/img/gta-v.webp',
    'fortnite': '/img/fortnite.jpg',
    'god of war': '/img/god-of-war.webp',
    'legend of zelda:ocarina of the time': '/img/zelda.jpg',
    'resident evil 4': '/img/resident-evil.jpg',
    'call of duty:warzone': '/img/call-of-duty.jpg',
    'hollow knight': '/img/hollow-knight.jpg',
    'elden ring': '/img/elden-ring.jpg',
    'assassins creed shadows': '/img/assassins-creed.jpeg',
    'red dead redemption 2': '/img/red-dead-redemption.avif',
    'overwatch 1': '/img/overwatch-1.jpg',
    'overwatch 2': '/img/overwatch-2.jpg',
    'league of legends': '/img/league-of-legends.jpg',
    'the last of us 1': '/img/the-last-of-us-1.jpg',
    'the last of us 2': '/img/the-last-of-us-2.jpg',
    'fifa es sports fc': '/img/fifa-ea-sports.jpg',
    'doom eternal': '/img/doom-eternal.jpeg',
    'apex legends': '/img/apex-legends.jpg',
    'valorant': '/img/valorant.webp',
  };

  const descripcionesJuegos = {
  "minecraft": "Un sandbox de bloques donde la creatividad es infinita. Los jugadores exploran, recolectan, construyen y sobreviven en mundos generados proceduralmente.",
  "gta v": "Acción-aventura de mundo abierto en la ciudad de Los Santos. Sigue a tres criminales en atracos épicos, conocido por su libertad de exploración y sátira social.",
  "fortnite": "Battle Royale masivo donde 100 jugadores luchan por ser el último en pie. Su mecánica distintiva es la construcción rápida para defensa y ataque.",
  "god of war": "Acción-aventura cinematográfica centrada en Kratos y su hijo Atreus. Combate visceral y estratégico con una profunda narrativa basada en la mitología nórdica.",
  "legend of zelda:ocarina of the time": "Mundo abierto expandido de Hyrule (cielo y tierra). Un sandbox de aventuras donde Link usa poderes como Ultramano para construir y resolver acertijos.",
  "resident evil 4": "Survival horror de acción en tercera persona. El agente Leon S. Kennedy rescata a la hija del presidente en un pueblo plagado de enemigos infectados (Ganados).",
  "call of duty:warzone": "Battle Royale masivo y gratuito con jugabilidad fluida de CoD. Famoso por su sistema de reaparición Gulag y acción constante en grandes mapas.",
  "hollow knight": "Metroidvania 2D con un hermoso estilo artístico. Un pequeño caballero explora el vasto y melancólico reino de insectos en ruinas de Hallownest.",
  "elden ring": "RPG de acción Soulslike en un vasto mundo abierto a caballo. Famoso por su alta dificultad, libertad de exploración y épica ambientación fantástica.",
  "assassins creed shadows": "Acción-aventura y sigilo ambientado en el Japón feudal. Permite jugar como Naoe (sigilo) y Yasuke (combate) en un mundo abierto dinámico.",
  "red dead redemption 2": "Aventura de mundo abierto ambientada en el ocaso del Salvaje Oeste. Narra la profunda y detallada historia del forajido Arthur Morgan y su banda.",
  "overwatch 1": "Hero Shooter multijugador 5v5 por equipos (OW2). Los jugadores eligen héroes con habilidades únicas para coordinarse en roles (Tanque, Daño, Soporte).",
  "overwatch 2": "Hero Shooter multijugador 5v5 por equipos (OW2). Los jugadores eligen héroes con habilidades únicas para coordinarse en roles (Tanque, Daño, Soporte).",
  "league of legends": "MOBA (Arena de Batalla) 5v5 donde equipos de Campeones buscan destruir el Nexo enemigo. Requiere alta estrategia de equipo y habilidad individual.",
  "the last of us 1": "Saga de acción-aventura con fuerte enfoque narrativo y survival horror. Sigue las vidas de Joel y Ellie en un mundo postapocalíptico lleno de infectados.",
  "the last of us 2": "Saga de acción-aventura con fuerte enfoque narrativo y survival horror. Sigue las vidas de Joel y Ellie en un mundo postapocalíptico lleno de infectados.",
  "fifa es sports fc": "El principal simulador de fútbol con licencias de ligas y equipos reales. Ofrece modos como Ultimate Team y una experiencia de gestión en Modo Carrera.",
  "doom eternal": "Un FPS extremadamente rápido y brutal. El Doom Slayer usa un arsenal y Glory Kills (ejecuciones) para obtener recursos y aniquilar hordas de demonios.",
  "apex legends": "Battle Royale gratuito y hero shooter por equipos de 3. Destaca por su movimiento rápido, el sistema de ping innovador y sus personajes únicos (Leyendas).",
  "valorant": "Shooter táctico 5v5 donde la precisión es clave. Combina el combate de armas clásico con habilidades estratégicas de los Agentes en partidas de ataque/defensa.",
};

 //Cargar juegos
  useEffect(() => {
    async function cargarJuegos() {
      const data = await getJuegos();
      setJuegos(data);
    }
    cargarJuegos();
  }, []);

  //Agregar un nuevo juego
  const manejarEnvio = async (e) => {
    e.preventDefault();
    if (!titulo.trim()) return alert("Debes escribir un titulo.");

    const tituloNormalizado = titulo.toLowerCase().trim();

    const imagenAuto = imagenesJuegos[tituloNormalizado] ||  "https://upload.wikimedia.org/wikipedia/commons/a/ac/No_image_available.svg"; // imagen genérica
    
        console.log("Buscando imagen para:", tituloNormalizado);
        console.log("Resultado encontrado:", imagenesJuegos[tituloNormalizado]);

    const nuevo = await addJuego({
      titulo: tituloNormalizado,
      plataforma, 
      puntuacion, 
      tipo, 
      imagen:imagenAuto 
    });

    setJuegos([...juegos, nuevo]);
    setTitulo('');
    setPlataforma('');
    setPuntuacion('');
    setTipo('');
    };

  //Editar un juego
  const manejarEditar = async (id) => {
    const nuevoTitulo = prompt('Nuevo nombre del juego');
    const nuevaPuntuacion = prompt('Nueva puntuación (0 a 5)');
    if (nuevoTitulo || nuevaPuntuacion) {
      await updateJuego(id, {
        titulo: nuevoTitulo || undefined,
        puntuacion: nuevaPuntuacion ? Number(nuevaPuntuacion) : undefined
      });
      const data = await getJuegos();
      setJuegos(data);
    };
  };

  //Eliminar un juego
  const manejarEliminar = async (id) => {
    if (confirm('¿Seguro que deseas eliminar este juego?')) {
      await deleteJuego(id);
      const data = await getJuegos();
      setJuegos(data);
    }
  };
 //Aumentar o disminuir horas jugadas
  const manejarHoras = async (id, cantidad) => {
    const juego = juegos.find((j) => j._id === id);
    const nuevasHoras = Math.max(0, (juego.horasJugadas || 0) + cantidad);
    await updateJuego(id, { horasJugadas: nuevasHoras });
    const data = await getJuegos();
    setJuegos(data);
  };

  //Marcar como completado / no completado
  const manejarCompletado = async (id, estadoActual) => {
    await updateJuego(id, { completado: !estadoActual });
    const data = await getJuegos();
    setJuegos(data);
  };

  const manejarFavorito = async (id, estadoActual) => {
    try {
      await updateJuego(id, { favorito: !estadoActual });
      const data = await getJuegos();
      setJuegos(data);
      console.log(`Juego con ID ${id} actualizado a favorito: ${!estadoActual}`);
    } catch (error) {
      console.error('Error al actualizar favorito:', error);
    }
  };

  const enviarReseña = async () => {
    if (!textoReseña.trim()) return alert('La reseña no puede estar vacia');
    
    try {
      let respuesta;

      //Editar reseña
      if (reseñaEditando) {
        respuesta = await fetch(`http://localhost:5000/api/resenas/${reseñaEditando._id}`, {
          method: 'PUT',
          headers: { 'Content-type': 'application/json' },
          body: JSON.stringify({ contenido: textoReseña })
        });
      }

      //Crear reseña
      else {
        respuesta = await fetch('http://localhost:5000/api/resenas', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            juegoId: juegoParaReseña._id,
            contenido: textoReseña
          })
        });
        const data = await res.json();
      }

      const nuevas = await getReseñas();
      setReseñas(nuevas);

      setTextoReseña('');
      setJuegoParaReseña(null);
      setReseñaEditando(null);

      alert('✔ Reseña guardada con exito');
    
    } catch (e) {
      console.error('Error al enviar reseña:', error);
      alert('❌ Hubo un error al guardar la reseña')
    }
  };
    

    const eliminarReseña = async (id) => {
      if (!confirm('¿Seguro que quieres eliminar esta reseña')) return;

      try {
        const res = await fetch(`http://localhost:5000/api/resenas/${id}`, {
          method: 'DELETE'
        });

        if (!res.ok) {
          const errText = await res.text();
          console.error('Error backend al eliminar reseña:', res.status, errText);
          alert('No se pudo elimiar la reseña (revisa la consola).');
          return;
        }
        
        const nuevas = await getReseñas();
        setReseñas(nuevas);
        alert('🗑️ Reseña eliminada correctamente');

      } catch (error) {
        console.error('Error eliminando reseña (frontend):', error);
        alert('❌ Error de red al eliminar la reseña');
      }
    };

    const abrirNuevaReseña = (juego) => {
      setReseñaEditando(null);
      setTextoReseña('');
      setJuegoParaReseña(juego);
    };

  const abrirEditar = (reseña) => {
    setTextoReseña(reseña.contenido);
    setReseñaEditando(reseña);
    setJuegoParaReseña(null);
  };


return (
  <div className="app-container">
    
    {/* menú */}
    <nav className="menu">
      <button className='menu-btn' onClick={() => setVista('inicio')}>Inicio</button>

    {/* Submenu */}
      <div className='submenu'>
        <button className='submenu-btn' onClick={() => setSubmenuAbierto(!submenuAbierto)}>Ver juegos {submenuAbierto ? '▲' : '▼'}</button>
        {submenuAbierto && (
          <div className='submenu-content'>
            <button onClick={() => setVista('completados')} className='submenu-link'>
              ✅ Completados
            </button>
            <button onClick={() => setVista('incompletos')} className='submenu-link'>
              ❌ Incompletos
            </button>
          </div>
        )}
      </div>
        
      <button className='menu-btn' onClick={() => setVista('acerca')}>Acerca de mí</button>
      <button className='menu-btn' onClick={() => setVista('favoritos')}>favoritos</button>
      <button className='menu-btn' onClick={() => setVista('reseñas')}>Reseñas</button>
    </nav>

    {/* vista inicio */}

    {vista === 'inicio' && (
      <section className='inicio'>
        <h1 className='app-title'>🎮 Game Tracker</h1>
        <form onSubmit={manejarEnvio}>
          <input
            type="text"
            placeholder='Nombre del juego'
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            />
            <input 
              type="text"
              placeholder="Plataforma (opcional)"
              value={plataforma}
              onChange={(e) => setPlataforma(e.target.value)}
            />
            <input
              type="number"
              placeholder="Puntuación (0-5)"
              min="0"
              max="5"
              value={puntuacion}
              onChange={(e) => setPuntuacion(e.target.value)}
            />
            <input 
              type="text" 
              placeholder='Tipo de juego (acción, aventura...)'
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
            />
            <input 
              type="text" 
              placeholder='URL de imagen del juego'
              value={imagen}
              onChange={(e) => setImagen(e.target.value)}
              />
            <button type="submit">Agregar</button>
        </form>
      </section>
    )}

    {/* vista principal de Ver juegos con el submenu */}
    {vista === 'ver-juegos' && (
      <section className='ver-juegos'>
        <h2>🎮 Ver juegos</h2>

        {/* Submenu */}
        <div className='submenu'>
          <button className='submenu-btn' onClick={() => setVista('completados')}>
            ✅ Completados
          </button>
          <button className='submenu-btn' onClick={() => setVista('incompletos')}>
            ❌ Incompletos
          </button>
        </div>
      </section>
    )}

{vista === 'completados' && (
  <section className='ver-juegos'>
    <h2>✅ Juegos Completados</h2>
    <ul>
      {juegos.filter((juego) => juego.completado).map((juego) => {
        console.log("🎨 Imagen renderizada:", juego.titulo, juego.imagen);

        return (
          <li
            key={juego._id}
            className='juego-card completado'
            onClick={() => setJuegoSeleccionado(juego)}
          >
            {juego.imagen && (
              <img
                src={juego.imagen}
                alt={juego.titulo}
                className='imagen-juego'
              />
            )}
            <strong className='titulo'>
              {juego.titulo?.toUpperCase()}
            </strong>
            {juego.plataforma && (
              <em className='plataforma'>({juego.plataforma})</em>
            )}
            <br />
            🎮 Tipo: {juego.tipo || 'Sin especificar'}
            <br />
            ⭐ {juego.puntuacion ?? 'Sin calificar'} - ⏱️{' '}
            {juego.horasJugadas ?? 0} horas
            <div className='acciones'>
              <button
                className={`btn ${juego.favorito ? 'btn-amarillo' : 'btn-verde'}`} onClick={(e) => {
                  e.stopPropagation();
                  console.log('Click en favorito:', juego.titulo, 'Estado actual:', juego.favorito);
                  manejarFavorito(juego._id, juego.favorito)}}>
                {juego.favorito ? '💔 Quitar de favoritos' : '💖 Agregar a favoritos'}
              </button>

              <button
                className='btn btn-amarillo'
                onClick={() => manejarCompletado(juego._id, true)}
              >
                Marcar como pendiente
              </button>
              <button
                className='btn'
                onClick={() => manejarEditar(juego._id)}
              >
                Editar
              </button>
              <button
                className='btn btn-rojo'
                onClick={() => manejarEliminar(juego._id)}
              >
                Eliminar
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  </section>
)}

    {/* Vista de juegos incompletos */}
        {vista === 'incompletos' && (
      <section className='ver-juegos'>
        <h2>❌ Juegos Pendientes</h2>
        <ul>
          {juegos.filter((juego) => !juego.completado).map((juego) => (
            <li key={juego._id} className='juego-card pendiente' onClick={() => setJuegoSeleccionado(juego)}>
              {juego.imagen && (
                <img src={juego.imagen} alt={juego.titulo} className='imagen-juego' />
              )}
              <strong className='titulo'>{juego.titulo?.toUpperCase()}</strong>{''}
              {juego.plataforma && <em className='plataforma'>({juego.plataforma})</em>}
              <br />
              🎮 Tipo: {juego.tipo || 'Sin especificar'}
              <br />
              ⭐ {juego.puntuacion ?? 'Sin calificar'} - ⏱️ {juego.horasJugadas ?? 0} horas
              <div className='acciones'>
                <button
                className={`btn ${juego.favorito ? 'btn-amarillo' : 'btn-verde'}`} onClick={(e) => {
                  e.stopPropagation();
                  console.log('Click en favorito:', juego.titulo, 'Estado actual:', juego.favorito);
                  manejarFavorito(juego._id, juego.favorito)}}>
                {juego.favorito ? '💔 Quitar de favoritos' : '💖 Agregar a favoritos'}
              </button>
                <button className='btn btn-verde' onClick={() => manejarCompletado(juego._id, false)}>
                  Marcar como completado
                </button>
                <button className='btn' onClick={() => manejarEditar(juego._id)}>Editar</button>
                <button className='btn btn-rojo' onClick={() => manejarEliminar(juego._id)}>Eliminar</button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    )}

    {vista === 'favoritos' && (
      <section className='ver-juegos'>
        <h2>💖 Juegos Favoritos</h2>
        <ul>
          {juegos.filter((juego) => juego.favorito).map((juego) => (
            <li key={juego._id} className='juego-card'>
              {juego.imagen && <img src={juego.imagen} alt={juego.titulo} className='imagen-juego' />}
              <strong className='titulo'>{juego.titulo?.toUpperCase()}</strong>
              <em>({juego.plataforma})</em>
              <br />
              ⭐ {juego.puntuacion ?? 'Sin calificar'} - ⏱️ {juego.horasJugadas ?? 0} horas
              <div className='acciones'>
                <button className='btn btn-rojo' onClick={() => manejarFavorito(juego._id, juego.favorito)}>
                💔 Quitar de favoritos
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    )}

{vista === 'reseñas' && (
  <section className='ver-juegos'>
    <h2>📝 Reseñas</h2>

    {reseñas.length === 0 ? (
      <p>No hay reseñas aún</p>
    ) : (
      <ul>
        {reseñas.map((r) => {
          console.log('ID DE RESEÑA:', r._id);

          return (
        
          <li key={r._id} className="juego-card reseña-card">
            <strong>{r.juegoId?.titulo || 'Juego eliminado'}</strong>
            <p className='reseña-texto'>{r.contenido}</p>

            <div className='acciones'>
              {/* Botón editar reseña */}
              <button className='btn btn-amarillo' onClick={() => abrirEditar(r)}>
                ✏️ Editar reseña
              </button>

              {/* Botón eliminar reseña */}
              <button className='btn btn-rojo' onClick={() => eliminarReseña(r._id)}>
                🗑️ Eliminar reseña
              </button>

              {/* Botón crear nueva */}
              <button className='btn btn-verde' onClick={() => abrirNuevaReseña(r.juegoId)}>
                ➕ Crear nueva reseña
              </button>
            </div>
          </li>
        );
      })}
      </ul>
    )}
  </section>
)}

{vista === 'acerca' && (
  <section className='seccion acerca'>
    <h2>💜 Sobre mi</h2>
    <img src="/img/perfil.jpg" alt="Fto perfil" className='imagen-perfil'/>
    <p>¡Hola! Soy <strong>Daniela</strong>, una persona creativa, soñadora y amante del aprendizaje. 
          Me encanta el diseño, la tecnología y crear experiencias digitales únicas. Soy alguien que le
          gusta las cosas raras pero que cuando una persona lo vea y mire mis proyectos sepa que esto lo
          hice yo, hasta ahora estoy aprendiendo pero es un proceso que me encanta.</p>
          <blockquote className='neon-suave'>"Me encanta lo diferente y entre mas raro es mejor."</blockquote>

    <p><strong>Tecnologías que estoy usando en este proyecto:</strong></p>
    <ul>
      <li>⚛️ React</li>
      <li>🟢 Node.js + Express</li>
      <li>🍃 MongoDB</li>
      <li>🎨 HTML, CSS y diseño estilo neón</li>
    </ul>

    <p className='neon-suave'>
      Gracias a Jovenes CreaTivos por
      tanto aprendizaje.💜 
    </p>
  </section>
)}

    {/* Fondo borroso en la pestaña de descripción */}
    {juegoSeleccionado && !juegoParaReseña && (
      <>
      <div className='overlay' onClick={() => setJuegoSeleccionado(null)}></div>

      <section className='detalle-juego'>
        <button className='btn btn-rojo' onClick={() => setJuegoSeleccionado(null)}>
          ← Volver
        </button>
        <h2>{juegoSeleccionado.titulo}</h2>
        <img src={juegoSeleccionado.imagen} alt={juegoSeleccionado.titulo} className='imagen-detalle' />

        <p className='descripcion'>
          {descripcionesJuegos[juegoSeleccionado.titulo.toLowerCase()] || 'Descripción no disponible.'}
        </p>
      
        <p>🎮 Plataforma: {juegoSeleccionado.plataforma || 'No especificada'}</p>
        <p>⭐ Puntuación: {juegoSeleccionado.puntuacion ?? 'Sin calificar'}</p>
        <p>⚔️ Tipo: {juegoSeleccionado.tipo || 'Sin especificar'}</p>
        <p>⏱️ Horas jugadas: {juegoSeleccionado.horasJugadas ?? 0}</p>
        <p>
          Estado:{''}
          {juegoSeleccionado.completado ? '✅ Completado' : '❌ Pendiente'}
        </p>

        <div className='acciones-detalle'>
          <button className='btn btn-verde'>❤️ Agregar a favoritos</button>
          <button className='btn btn-amarillo' onClick={() => {
            console.log('ABRIENDO RESEÑA PARA:', juegoSeleccionado);
            const juegoTemp = juegoSeleccionado;
            setJuegoSeleccionado(null);
            setTimeout(() => {
              setJuegoParaReseña(juegoTemp);
            }, 50);
          }}
            >✍️ Crear / Ver Reseñas</button>
        </div>
      </section>
      </>
    )}

    {/* Fondo borroso para crear la reseña */}
    {(juegoParaReseña || reseñaEditando) && (
      <>

      <div className='overlay' onClick={() => {
        setJuegoParaReseña(null);
        setReseñaEditando(null);
        setTextoReseña('');
      }}></div>
    
      <section className='modal-juego'>
        <button className='btn btn-rojo' onClick={() => {
          setJuegoParaReseña(null)
          setReseñaEditando(null);
          setTextoReseña('');
        }}>
          ✖ Cerrar
        </button>
        
        <h2>
          {reseñaEditando
            ? 'Editar reseña de: ' + reseñaEditando.juegoId.titulo
            : 'Crear reseña para : ' + juegoParaReseña.titulo}
        </h2>

        <textarea 
          className='textarea-resena'
          placeholder='Escribe tu reseña aquí...'
          value={textoReseña}
          onChange={(e) => setTextoReseña(e.target.value)}
          ></textarea>
          <button className='btn btn-verde' onClick={enviarReseña}>
            ✔ {reseñaEditando ? 'Guardar cambios' : 'Guardar reseña'}
          </button>
      </section>
      </>
    )}

    </div>
)};

  export default App;
// Commit 7 placeholder
