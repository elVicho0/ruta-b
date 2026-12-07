/**
 * Catálogo de señales: de la calle (verticales, demarcaciones, semáforos, Carabineros)
 * y del vehículo (testigos del tablero, luces y señales del conductor).
 * Las que no llevan `arte` usan el dibujo oficial del Libro para la Conducción en Chile (CONASET),
 * guardado en public/senales/<id>.webp. Las demás son dibujos propios de elementos que el libro no ilustra.
 */

export type Arte =
  /** Dibujo oficial. `panel`: fondo claro para figuras oscuras (semáforos y Carabineros) */
  | { t: 'oficial'; src: string; panel?: boolean }
  | { t: 'servicio'; g?: string; texto?: string }
  | { t: 'pavimento'; d: string }
  | { t: 'semaforo'; modo?: 'vehicular' | 'peatonal'; on?: ('rojo' | 'amarillo' | 'verde' | 'flecha')[]; parpadea?: boolean }
  | { t: 'tablero'; g: string; color: 'rojo' | 'ambar' | 'verde' | 'azul' }
  | { t: 'figura'; g: string }
  | { t: 'luces'; modo: string };

export type CategoriaId =
  | 'reglamentaria'
  | 'preventiva'
  | 'transitoria'
  | 'informativa'
  | 'demarcacion'
  | 'semaforo'
  | 'carabinero'
  | 'tablero'
  | 'luces'
  | 'conductor';

export interface Categoria {
  id: CategoriaId;
  ambito: 'calle' | 'vehiculo';
  nombre: string;
  descripcion: string;
  pista: string;
}

export interface Senal {
  id: string;
  cat: CategoriaId;
  grupo: string;
  nombre: string;
  significado: string;
  accion: string;
  arte: Arte;
}

export const CATEGORIAS: Categoria[] = [
  { id: 'reglamentaria', ambito: 'calle', nombre: 'Reglamentarias', descripcion: 'Obligaciones, prohibiciones y restricciones. Desobedecerlas es infracción.', pista: 'Círculo con borde rojo · PARE · CEDA EL PASO' },
  { id: 'preventiva', ambito: 'calle', nombre: 'Preventivas', descripcion: 'Advierten un peligro adelante para que reduzcas la velocidad y anticipes.', pista: 'Rombo amarillo con símbolo negro' },
  { id: 'transitoria', ambito: 'calle', nombre: 'Transitorias y obras', descripcion: 'Trabajos o situaciones temporales en la vía.', pista: 'Fondo naranjo; solo la primera es amarilla' },
  { id: 'informativa', ambito: 'calle', nombre: 'Informativas', descripcion: 'Destinos, distancias, servicios y turismo.', pista: 'Verde o azul: rutas · Azul: servicios · Café: turismo' },
  { id: 'demarcacion', ambito: 'calle', nombre: 'Demarcaciones', descripcion: 'Líneas, flechas y leyendas pintadas en el pavimento.', pista: 'Continua: no cruzar · Segmentada: se puede cruzar' },
  { id: 'semaforo', ambito: 'calle', nombre: 'Semáforos', descripcion: 'Vehiculares, peatonales, para ciclistas y ferroviarios.', pista: 'Rojo · Amarillo · Verde · Flechas · Intermitentes' },
  { id: 'carabinero', ambito: 'calle', nombre: 'Señales de Carabineros', descripcion: 'La posición de quien dirige el tránsito. Prevalece sobre todo lo demás.', pista: 'Máxima jerarquía' },
  { id: 'tablero', ambito: 'vehiculo', nombre: 'Testigos del tablero', descripcion: 'Luces del panel de instrumentos.', pista: 'Rojo: detente · Ámbar: revisa pronto · Verde/azul: informa' },
  { id: 'luces', ambito: 'vehiculo', nombre: 'Luces del vehículo', descripcion: 'Qué luz usar y qué comunica cada una a los demás.', pista: 'Bajas, altas, neblineros, intermitentes, balizas' },
  { id: 'conductor', ambito: 'vehiculo', nombre: 'Señales del conductor', descripcion: 'Señales con el brazo y uso de la bocina.', pista: 'Cuando no funcionan las luces' }
];

const s = (id: string, cat: CategoriaId, grupo: string, nombre: string, significado: string, accion: string, arte?: Arte): Senal => ({
  id,
  cat,
  grupo,
  nombre,
  significado,
  accion,
  arte: arte ?? { t: 'oficial', src: id, panel: cat === 'semaforo' || cat === 'carabinero' }
});

const tab = (g: string, color: Extract<Arte, { t: 'tablero' }>['color']): Arte => ({ t: 'tablero', g, color });

export const SENALES: Senal[] = [
  /* ===================== REGLAMENTARIAS ===================== */
  s('pare', 'reglamentaria', 'Prioridad', 'PARE', 'Obliga a detenerse completamente antes de la línea de detención.', 'Detente por completo, mira y cede el paso a todos los que circulan por la vía transversal. Avanza solo cuando sea seguro.'),
  s('ceda-el-paso', 'reglamentaria', 'Prioridad', 'CEDA EL PASO', 'Debes ceder el paso a los vehículos que circulan por la vía a la que te incorporas.', 'Reduce la velocidad y detente si es necesario para no interferir con quienes tienen preferencia.'),
  s('no-virar-izquierda', 'reglamentaria', 'Prohibición', 'No virar a la izquierda', 'Prohíbe el viraje a la izquierda desde ese punto.', 'Continúa derecho o vira a la derecha si está permitido; busca otra ruta.'),
  s('no-virar-derecha', 'reglamentaria', 'Prohibición', 'No virar a la derecha', 'Prohíbe el viraje a la derecha desde ese punto.', 'Sigue derecho o vira a la izquierda si está permitido.'),
  s('no-virar-u', 'reglamentaria', 'Prohibición', 'No virar en U', 'Prohíbe dar la vuelta en U.', 'Busca un retorno permitido más adelante.'),
  s('no-adelantar', 'reglamentaria', 'Prohibición', 'No adelantar', 'Prohíbe adelantar a otros vehículos motorizados en el tramo señalizado.', 'Mantente detrás del vehículo de adelante hasta que termine la prohibición.'),
  s('no-estacionar', 'reglamentaria', 'Prohibición', 'No estacionar', 'Prohíbe estacionar en el lado de la calzada donde está la señal.', 'Puedes detenerte un momento para subir o bajar pasajeros, pero no dejar el vehículo estacionado.'),
  s('no-estacionar-ni-detenerse', 'reglamentaria', 'Prohibición', 'No estacionar ni detenerse', 'Prohíbe estacionar y también detenerse, aunque sea un momento.', 'No te detengas en ese tramo salvo por razones del tránsito (semáforo, congestión).'),
  s('no-entrar', 'reglamentaria', 'Prohibición', 'No entrar', 'Prohíbe el ingreso de vehículos a esa vía, normalmente porque el tránsito viene en sentido contrario.', 'No ingreses. Busca otra calle.'),
  s('no-bocina', 'reglamentaria', 'Prohibición', 'Silencio (prohibido usar la bocina)', 'Prohíbe tocar la bocina en la zona (hospitales, zonas residenciales).', 'No uses la bocina salvo para evitar un siniestro inminente.'),
  s('no-camiones', 'reglamentaria', 'Prohibición', 'Prohibida la circulación de vehículos de carga', 'Los camiones y vehículos de carga no pueden ingresar a esa vía.', 'Si conduces un vehículo de carga, toma una ruta alternativa.'),
  s('no-buses', 'reglamentaria', 'Prohibición', 'Prohibida la circulación de buses', 'Los buses no pueden ingresar a esa vía.', 'Aplica a buses; los autos pueden circular.'),
  s('no-bicicletas', 'reglamentaria', 'Prohibición', 'Prohibida la circulación de bicicletas', 'Las bicicletas no pueden circular por esa vía.', 'Si vas en bicicleta, usa otra ruta.'),
  s('no-motos', 'reglamentaria', 'Prohibición', 'Prohibida la circulación de motocicletas', 'Las motos no pueden ingresar.', 'Aplica a motocicletas.'),
  s('no-peatones', 'reglamentaria', 'Prohibición', 'Prohibido el tránsito de peatones', 'Los peatones no pueden circular por esa vía (por ejemplo, autopistas).', 'Como conductor, no esperes peatones, pero mantente atento.'),
  s('no-traccion-animal', 'reglamentaria', 'Prohibición', 'Prohibidos vehículos de tracción animal', 'Carretas y vehículos tirados por animales no pueden circular.', 'Aplica a vehículos de tracción animal.'),
  s('no-maquinaria', 'reglamentaria', 'Prohibición', 'Prohibida la maquinaria agrícola', 'Tractores y maquinaria agrícola no pueden circular.', 'Aplica a maquinaria; busca otra ruta.'),
  s('no-vehiculos-motorizados', 'reglamentaria', 'Prohibición', 'Prohibidos los vehículos motorizados', 'Ningún vehículo motorizado puede ingresar.', 'No ingreses con tu auto.'),
  s('no-bloquear-cruce', 'reglamentaria', 'Prohibición', 'No bloquear cruce', 'Prohíbe quedar detenido dentro de la intersección.', 'Entra al cruce solo si hay espacio para salir de él; si no, espera antes de la línea.'),
  s('no-cambiar-pista', 'reglamentaria', 'Prohibición', 'No cambiar de pista', 'Prohíbe cambiarse de pista en el tramo señalizado.', 'Elige tu pista antes y mantente en ella.'),
  s('pare-ninos', 'reglamentaria', 'Prioridad', 'PARE NIÑOS', 'La usa el personal que ayuda a cruzar a los escolares: obliga a detenerse.', 'Detente por completo y espera a que los niños terminen de cruzar.'),
  s('fin-restriccion', 'reglamentaria', 'Restricción', 'Fin de prohibición o restricción', 'Pone término a la restricción que muestra en su interior (por ejemplo, No adelantar o una velocidad máxima).', 'Desde aquí vuelve a regir la norma general de la vía.'),
  s('vel-max-30', 'reglamentaria', 'Restricción', 'Velocidad máxima 30 km/h', 'No se puede superar los 30 km/h (zonas residenciales, escolares o "zona 30").', 'Ajusta tu velocidad a 30 km/h o menos.'),
  s('vel-max-50', 'reglamentaria', 'Restricción', 'Velocidad máxima 50 km/h', 'No se puede superar los 50 km/h desde la señal.', 'Ajusta tu velocidad a 50 km/h o menos.'),
  s('vel-max-60', 'reglamentaria', 'Restricción', 'Velocidad máxima 60 km/h', 'No se puede superar los 60 km/h en ese tramo.', 'La señal manda sobre el límite urbano general de 50 km/h.'),
  s('vel-max-80', 'reglamentaria', 'Restricción', 'Velocidad máxima 80 km/h', 'No se puede superar los 80 km/h.', 'Ajusta tu velocidad.'),
  s('vel-max-100', 'reglamentaria', 'Restricción', 'Velocidad máxima 100 km/h', 'No se puede superar los 100 km/h.', 'Es el límite habitual en carreteras para autos.'),
  s('vel-max-120', 'reglamentaria', 'Restricción', 'Velocidad máxima 120 km/h', 'No se puede superar los 120 km/h. Es el límite general en zonas rurales con 2 o más pistas por sentido.', 'Ajusta tu velocidad; la señal manda sobre el límite general.'),
  s('vel-minima', 'reglamentaria', 'Restricción', 'Velocidad mínima', 'Obliga a circular al menos a la velocidad indicada (salvo congestión o mal clima).', 'No circules más lento que lo indicado si las condiciones lo permiten.'),
  s('zona-30', 'reglamentaria', 'Restricción', 'Velocidad máxima zona 30', 'Todo el sector señalizado tiene una velocidad máxima de 30 km/h, hasta la señal "Fin zona 30".', 'Circula a 30 km/h o menos; atento a peatones y ciclistas.'),
  s('peso-maximo', 'reglamentaria', 'Restricción', 'Peso máximo permitido', 'Prohíbe el paso de vehículos cuyo peso total supere el indicado (en toneladas).', 'Si tu vehículo pesa más, no ingreses (por ejemplo, a un puente).'),
  s('altura-maxima', 'reglamentaria', 'Restricción', 'Altura máxima permitida', 'Prohíbe el paso de vehículos más altos que lo indicado.', 'Considera la carga en el techo.'),
  s('ancho-maximo', 'reglamentaria', 'Restricción', 'Ancho máximo permitido', 'Prohíbe el paso de vehículos más anchos que lo indicado.', 'Verifica el ancho de tu vehículo o remolque.'),
  s('direccion-obligada-recto', 'reglamentaria', 'Obligación', 'Dirección obligada: seguir derecho', 'Solo puedes continuar de frente.', 'No vires; sigue derecho.'),
  s('direccion-obligada-derecha', 'reglamentaria', 'Obligación', 'Dirección obligada: virar a la derecha', 'Obliga a virar a la derecha.', 'Ubícate en la pista derecha con anticipación y vira.'),
  s('direccion-obligada-izquierda', 'reglamentaria', 'Obligación', 'Dirección obligada: virar a la izquierda', 'Obliga a virar a la izquierda.', 'Ubícate a la izquierda con anticipación y vira.'),
  s('mantener-derecha', 'reglamentaria', 'Obligación', 'Mantenga su derecha', 'Obliga a circular por el lado derecho de la calzada.', 'Circula por la derecha y deja libre la izquierda para adelantar.'),
  s('paso-obligado-derecha', 'reglamentaria', 'Obligación', 'Paso obligado por la derecha', 'Obliga a pasar por el lado derecho de un obstáculo, isla o bandejón.', 'Rodea el obstáculo por la derecha.'),
  s('paso-vertice', 'reglamentaria', 'Obligación', 'Paso vértice', 'Se puede pasar por cualquiera de los dos lados del obstáculo.', 'Elige un lado con anticipación y señaliza.'),
  s('minirrotonda', 'reglamentaria', 'Obligación', 'Minirrotonda', 'Obliga a circular alrededor de la minirrotonda en el sentido de las flechas.', 'Cede el paso a quienes ya circulan en ella y gira en el sentido indicado.'),
  s('luces-encendidas', 'reglamentaria', 'Obligación', 'Luces encendidas', 'Obliga a circular con las luces encendidas en el tramo (por ejemplo, túneles o rutas señalizadas).', 'Enciende las luces bajas.'),
  s('uso-cadenas', 'reglamentaria', 'Obligación', 'Uso obligatorio de cadenas', 'Obliga a llevar cadenas instaladas en las ruedas motrices (caminos de montaña con nieve o hielo).', 'Instala las cadenas antes de continuar.'),
  s('transito-peatones', 'reglamentaria', 'Obligación', 'Tránsito de peatones', 'Indica a los peatones por qué lado deben circular.', 'Atento a peatones en ese costado de la vía.'),
  s('circulacion-ambos-sentidos', 'reglamentaria', 'Sentido del tránsito', 'Circulación en ambos sentidos', 'Advierte que la vía tiene tránsito en los dos sentidos.', 'Mantente a la derecha; espera vehículos de frente.'),
  s('preferencia-sentido-contrario', 'reglamentaria', 'Prioridad', 'Preferencia al sentido contrario', 'En un tramo angosto, quienes vienen de frente tienen la preferencia.', 'Si no caben dos vehículos, detente y deja pasar al que viene de frente.'),
  s('virar-derecha-luz-roja', 'reglamentaria', 'Autorización', 'Permitido virar a la derecha con luz roja', 'Autoriza virar a la derecha aun con el semáforo en rojo.', 'Detente primero, cede el paso a peatones y vehículos con luz verde y vira con precaución.'),
  s('solo-bicicletas', 'reglamentaria', 'Obligación', 'Solo bicicletas', 'Ciclovía: uso exclusivo de ciclistas.', 'No circules, estaciones ni te detengas en ella con tu auto.'),
  s('solo-peatones', 'reglamentaria', 'Obligación', 'Tránsito peatonal', 'Calle o sector de uso peatonal.', 'No ingreses con vehículos.'),
  s('solo-buses', 'reglamentaria', 'Obligación', 'Solo transporte público', 'Pista o vía reservada para el transporte público.', 'No circules por ella salvo donde la señal o demarcación lo permita (por ejemplo, para virar).'),
  s('sentido-transito', 'reglamentaria', 'Sentido del tránsito', 'Tránsito en un solo sentido', 'Indica que la calle es de un solo sentido, en la dirección de la flecha.', 'Circula solo en la dirección indicada.'),
  s('doble-transito', 'reglamentaria', 'Sentido del tránsito', 'Tránsito en ambos sentidos', 'Flecha de dos puntas: la calle tiene tránsito en los dos sentidos.', 'Mantente a la derecha; espera vehículos de frente.'),
  s('cruz-san-andres', 'preventiva', 'Cruces ferroviarios', 'Cruz de San Andrés', 'Señala el punto exacto de un cruce ferroviario a nivel. El tren tiene siempre preferencia.', 'Reduce, mira y escucha. Detente si se acerca un tren o hay señales activas.'),
  s('estacionamiento-permitido', 'informativa', 'Vías y control', 'Estacionamiento permitido', 'Lugar donde está permitido estacionar.', 'Estaciona respetando las demarcaciones y los horarios indicados.'),
  s('ciclistas-virar-derecha', 'reglamentaria', 'Prioridad', 'Al virar a la derecha, preferencia ciclistas', 'Al virar a la derecha debes ceder el paso a los ciclistas que siguen por la ciclovía.', 'Mira el espejo y el punto ciego, espera que pasen y recién vira.'),
  s('ciclistas-virar-izquierda', 'reglamentaria', 'Prioridad', 'Al virar a la izquierda, preferencia ciclistas', 'Al virar a la izquierda debes ceder el paso a los ciclistas que siguen por la ciclovía.', 'Mira el espejo y el punto ciego, espera que pasen y recién vira.'),
  s('ciclistas-cambiar-pista', 'reglamentaria', 'Prioridad', 'Al cambiar de pista, preferencia ciclistas', 'Si te cambias de pista cruzando la de los ciclistas, ellos tienen la preferencia.', 'Señaliza, revisa el punto ciego y espera a que pasen.'),
  s('no-carros-mano', 'reglamentaria', 'Prohibición', 'Prohibida la circulación de carros de mano', 'No pueden circular carros empujados o tirados por personas.', 'Aplica a carros de mano; los autos pueden circular.'),
  s('no-estacionar-excepto', 'reglamentaria', 'Prohibición', 'Prohibido estacionar, excepto los indicados', 'Nadie puede estacionar, salvo los vehículos que nombra la placa (en el ejemplo, los de personas con discapacidad).', 'Si tu vehículo no está en la excepción, no estaciones ahí ni un momento.'),
  s('largo-maximo', 'reglamentaria', 'Restricción', 'Largo máximo permitido', 'Prohíbe el paso de vehículos más largos que lo indicado.', 'Cuenta también el remolque.'),
  s('peso-eje', 'reglamentaria', 'Restricción', 'Peso máximo por eje', 'Prohíbe el paso si algún eje carga más peso que el indicado.', 'Afecta sobre todo a camiones y buses.'),
  s('solo-televia', 'reglamentaria', 'Restricción', 'Solo televía o sistema complementario', 'Solo pueden circular vehículos con televía (TAG) o con el sistema complementario, como el pase diario.', 'Si no tienes ninguno, sal antes de entrar a ese tramo.'),
  s('pesados-derecha', 'reglamentaria', 'Obligación', 'Vehículo pesado, mantenga su derecha', 'Obliga a camiones y vehículos pesados a circular por la derecha.', 'Espera camiones en la pista derecha.'),
  s('paso-obligado-izquierda', 'reglamentaria', 'Obligación', 'Paso obligado por la izquierda', 'Obliga a pasar por el lado izquierdo de un obstáculo, isla o bandejón.', 'Rodea el obstáculo por la izquierda.'),
  s('control', 'reglamentaria', 'Obligación', 'Control', 'Obliga a detenerse en el control que indica la placa (en el ejemplo, la aduana).', 'Reduce, detente y sigue las instrucciones del personal.'),
  s('solo-motocicletas', 'reglamentaria', 'Obligación', 'Solo motocicletas', 'Vía, pista o espacio reservado para motos.', 'No lo uses con tu auto.'),
  s('via-segregada-buses', 'reglamentaria', 'Obligación', 'Vía segregada para buses', 'Calzada dividida: los buses van por un lado y los demás vehículos por el otro.', 'Circula por el lado del auto y no entres al de los buses.'),
  s('segregada-motorizados-ciclos', 'reglamentaria', 'Obligación', 'Superficie segregada motorizados-ciclos', 'Los vehículos motorizados y las bicicletas circulan por espacios separados, como muestra el dibujo.', 'Mantente en tu lado y no invadas el de los ciclistas.'),
  s('segregada-peatones-ciclos', 'reglamentaria', 'Obligación', 'Superficie segregada peatones-ciclos', 'Peatones y ciclistas comparten el lugar, cada uno por su lado.', 'No ingreses con vehículos motorizados.'),
  s('estacionamiento-reservado', 'reglamentaria', 'Autorización', 'Estacionamiento reservado', 'Solo pueden estacionar los vehículos que nombra la placa.', 'Si tu vehículo no está autorizado, busca otro lugar.'),
  s('virar-izquierda-luz-roja', 'reglamentaria', 'Autorización', 'Permitido virar a la izquierda con luz roja', 'Autoriza virar a la izquierda aun con el semáforo en rojo.', 'Detente primero, cede el paso a peatones y vehículos con luz verde y vira con precaución.'),

  /* ===================== PREVENTIVAS ===================== */
  s('curva-derecha', 'preventiva', 'Geometría de la vía', 'Curva a la derecha', 'Se aproxima una curva hacia la derecha.', 'Reduce la velocidad antes de la curva y mantente en tu pista.'),
  s('curva-izquierda', 'preventiva', 'Geometría de la vía', 'Curva a la izquierda', 'Se aproxima una curva hacia la izquierda.', 'Reduce antes de entrar; no invadas la pista contraria.'),
  s('curva-cerrada-derecha', 'preventiva', 'Geometría de la vía', 'Curva cerrada a la derecha', 'Curva de radio muy pequeño hacia la derecha.', 'Reduce considerablemente la velocidad.'),
  s('curva-cerrada-izquierda', 'preventiva', 'Geometría de la vía', 'Curva cerrada a la izquierda', 'Curva de radio muy pequeño hacia la izquierda.', 'Reduce considerablemente la velocidad.'),
  s('curva-contracurva-derecha', 'preventiva', 'Geometría de la vía', 'Curva y contracurva (primero a la derecha)', 'Dos curvas seguidas en sentidos opuestos.', 'Reduce y no adelantes.'),
  s('curva-contracurva-izquierda', 'preventiva', 'Geometría de la vía', 'Curva y contracurva (primero a la izquierda)', 'Dos curvas seguidas en sentidos opuestos.', 'Reduce y no adelantes.'),
  s('camino-sinuoso', 'preventiva', 'Geometría de la vía', 'Zona de curvas (primera a la derecha)', 'Sucesión de varias curvas.', 'Reduce la velocidad durante todo el tramo.'),
  s('cruce-vias', 'preventiva', 'Intersecciones', 'Cruce de vías', 'Se aproxima una intersección de dos vías.', 'Reduce y prepárate para ceder el paso.'),
  s('empalme-derecha', 'preventiva', 'Intersecciones', 'Empalme lateral por la derecha', 'Una vía se une por la derecha.', 'Atento a vehículos que se incorporan.'),
  s('empalme-izquierda', 'preventiva', 'Intersecciones', 'Empalme lateral por la izquierda', 'Una vía se une por la izquierda.', 'Atento a vehículos que se incorporan.'),
  s('empalme-t', 'preventiva', 'Intersecciones', 'Bifurcación en T', 'La vía termina en una intersección en T.', 'Prepárate para virar a la derecha o a la izquierda.'),
  s('bifurcacion-y', 'preventiva', 'Intersecciones', 'Bifurcación en Y', 'La vía se divide en dos.', 'Elige tu pista con anticipación.'),
  s('rotonda-prev', 'preventiva', 'Intersecciones', 'Rotonda adelante', 'Se aproxima una rotonda.', 'Reduce y cede el paso a quienes ya circulan en ella.'),
  s('semaforo-adelante', 'preventiva', 'Intersecciones', 'Semáforo adelante', 'Hay un semáforo más adelante.', 'Reduce y prepárate para detenerte.'),
  s('pare-adelante', 'preventiva', 'Intersecciones', 'PARE adelante', 'Más adelante hay una señal PARE.', 'Reduce para detenerte completamente en la línea.'),
  s('ceda-adelante', 'preventiva', 'Intersecciones', 'CEDA EL PASO adelante', 'Más adelante hay una señal CEDA EL PASO.', 'Reduce y prepárate para ceder.'),
  s('estrechamiento-ambos', 'preventiva', 'Ancho de la vía', 'Angostamiento de la calzada', 'La calzada se angosta por ambos lados.', 'Reduce y mantente en tu pista.'),
  s('estrechamiento-derecha', 'preventiva', 'Ancho de la vía', 'Angostamiento por la derecha', 'La calzada se angosta por el lado derecho.', 'Prepárate para desplazarte a la izquierda con precaución.'),
  s('estrechamiento-izquierda', 'preventiva', 'Ancho de la vía', 'Angostamiento por la izquierda', 'La calzada se angosta por el lado izquierdo.', 'Mantente a la derecha.'),
  s('ensanche', 'preventiva', 'Ancho de la vía', 'Ensanche de la calzada', 'La calzada se ensancha.', 'Atento a la nueva distribución de pistas.'),
  s('puente-angosto', 'preventiva', 'Ancho de la vía', 'Puente angosto', 'Se aproxima un puente más angosto que la vía.', 'Reduce; si no caben dos vehículos, cede el paso.'),
  s('doble-sentido-prev', 'preventiva', 'Ancho de la vía', 'Dos sentidos de tránsito', 'Comienza un tramo con tránsito en los dos sentidos.', 'Mantente a la derecha; vehículos vendrán de frente.'),
  s('pendiente-bajada', 'preventiva', 'Superficie y relieve', 'Pendiente fuerte de bajada', 'Bajada pronunciada adelante.', 'Usa una marcha baja (freno motor) y no bajes en neutro.'),
  s('pendiente-subida', 'preventiva', 'Superficie y relieve', 'Pendiente fuerte de subida', 'Subida pronunciada adelante.', 'Atento a vehículos lentos; usa la marcha adecuada.'),
  s('resalto', 'preventiva', 'Superficie y relieve', 'Resalto (lomo de toro)', 'Elevación en la calzada para reducir velocidad.', 'Reduce la velocidad antes de pasarlo.'),
  s('baden', 'preventiva', 'Superficie y relieve', 'Badén', 'Depresión en la calzada (paso de agua).', 'Reduce; puede haber agua acumulada.'),
  s('calzada-resbaladiza', 'preventiva', 'Superficie y relieve', 'Pavimento resbaladizo', 'La superficie puede ser resbaladiza, sobre todo mojada.', 'Reduce, evita frenazos y giros bruscos.'),
  s('derrumbes', 'preventiva', 'Superficie y relieve', 'Zona de derrumbes', 'Pueden caer rocas o tierra a la calzada.', 'Reduce, mantente atento y no te detengas en la zona.'),
  s('viento-lateral', 'preventiva', 'Clima y entorno', 'Viento lateral', 'La manga de viento advierte ráfagas cruzadas.', 'Sujeta firme el volante y reduce, sobre todo con vehículos altos.'),
  s('tunel', 'preventiva', 'Clima y entorno', 'Proximidad de túnel', 'Se aproxima un túnel.', 'Enciende las luces, no adelantes y no te detengas.'),
  s('aviones', 'preventiva', 'Clima y entorno', 'Aeropuerto o aeródromo', 'Zona próxima a un aeropuerto: pueden pasar aviones a baja altura.', 'Evita distraerte y frenar de improviso.'),
  s('peatones-prev', 'preventiva', 'Usuarios', 'Zona de peatones', 'Sector con presencia frecuente de peatones. En la calle también la verás en amarillo limón fluorescente.', 'Reduce y prepárate para ceder el paso a peatones.'),
  s('ninos-jugando', 'preventiva', 'Usuarios', 'Niños jugando', 'Puede haber niños jugando cerca o en la calzada.', 'Reduce mucho la velocidad: un niño puede aparecer de improviso.'),
  s('peligro', 'preventiva', 'Otros', 'Peligro', 'Advierte un peligro que no tiene una señal específica; suele llevar una placa que lo explica.', 'Reduce, no adelantes y lee la placa adicional.'),
  s('zona-escolar', 'preventiva', 'Usuarios', 'Zona de escuela', 'Proximidad de un establecimiento educacional: niños cruzando. En la calle también la verás en amarillo limón fluorescente.', 'Reduce la velocidad y extrema la atención a niños.'),
  s('ciclistas-prev', 'preventiva', 'Usuarios', 'Ciclistas en la vía', 'Presencia frecuente de ciclistas.', 'Reduce y al adelantarlos deja 1,5 m de distancia lateral.'),
  s('animales', 'preventiva', 'Usuarios', 'Animales en la vía (ganado)', 'Paso frecuente de ganado.', 'Reduce; un animal puede aparecer de improviso.'),
  s('animales-silvestres', 'preventiva', 'Usuarios', 'Animales en la vía (silvestres)', 'Zona de cruce de fauna silvestre.', 'Reduce, sobre todo al amanecer y anochecer.'),
  s('maquinaria-agricola', 'preventiva', 'Usuarios', 'Maquinaria agrícola', 'Posible presencia de tractores y maquinaria lenta.', 'Reduce y adelanta solo con visibilidad y espacio.'),
  s('ferrocarril-barreras', 'preventiva', 'Cruces ferroviarios', 'Cruce ferroviario con barreras', 'Se aproxima un cruce con el ferrocarril que tiene barreras.', 'Reduce; si las barreras bajan o suenan alarmas, detente.'),
  s('ferrocarril-sin-barreras', 'preventiva', 'Cruces ferroviarios', 'Cruce ferroviario sin barreras', 'Se aproxima un cruce con el ferrocarril sin barreras.', 'Reduce, mira a ambos lados y escucha antes de cruzar.'),
  s('altura-limitada', 'preventiva', 'Restricciones', 'Proximidad de altura máxima', 'Adelante hay un paso con altura limitada.', 'Verifica la altura de tu vehículo y su carga.'),
  s('zona-curvas-izquierda', 'preventiva', 'Geometría de la vía', 'Zona de curvas (primera a la izquierda)', 'Sucesión de varias curvas; la primera es a la izquierda.', 'Reduce la velocidad durante todo el tramo.'),
  s('contracurva-cerrada-derecha', 'preventiva', 'Geometría de la vía', 'Curva y contracurva cerrada (primero a la derecha)', 'Dos curvas cerradas seguidas; la primera es a la derecha.', 'Reduce bastante antes de la primera y no adelantes.'),
  s('contracurva-cerrada-izquierda', 'preventiva', 'Geometría de la vía', 'Curva y contracurva cerrada (primero a la izquierda)', 'Dos curvas cerradas seguidas; la primera es a la izquierda.', 'Reduce bastante antes de la primera y no adelantes.'),
  s('curva-muy-cerrada-derecha', 'preventiva', 'Geometría de la vía', 'Curva muy cerrada a la derecha', 'Curva en forma de U hacia la derecha, típica de cuestas.', 'Reduce al mínimo antes de entrar y mantente en tu pista.'),
  s('curva-muy-cerrada-izquierda', 'preventiva', 'Geometría de la vía', 'Curva muy cerrada a la izquierda', 'Curva en forma de U hacia la izquierda, típica de cuestas.', 'Reduce al mínimo antes de entrar y no la cortes.'),
  s('empalmes-sucesivos-derecha', 'preventiva', 'Intersecciones', 'Empalmes sucesivos (primero por la izquierda)', 'Dos vías se unen una después de la otra: primero por la izquierda y luego por la derecha.', 'Reduce y atento a vehículos que entran por ambos lados.'),
  s('empalmes-sucesivos-izquierda', 'preventiva', 'Intersecciones', 'Empalmes sucesivos (primero por la derecha)', 'Dos vías se unen una después de la otra: primero por la derecha y luego por la izquierda.', 'Reduce y atento a vehículos que entran por ambos lados.'),
  s('convergencia-derecha', 'preventiva', 'Intersecciones', 'Convergencia por la derecha', 'Una vía se incorpora en diagonal por tu derecha.', 'Facilita la incorporación: ajusta la velocidad o cámbiate de pista si es seguro.'),
  s('convergencia-izquierda', 'preventiva', 'Intersecciones', 'Convergencia por la izquierda', 'Una vía se incorpora en diagonal por tu izquierda.', 'Facilita la incorporación y mantente en tu pista.'),
  s('cruce-ciclista', 'preventiva', 'Usuarios', 'Cruce ciclista', 'Más adelante una ciclovía cruza la calzada.', 'Reduce y prepárate para ceder el paso a los ciclistas.'),
  s('paso-cebra-prev', 'preventiva', 'Usuarios', 'Proximidad de paso de cebra', 'Se aproxima un paso peatonal sin semáforo.', 'Reduce y prepárate para detenerte: el peatón tiene prioridad.'),
  s('carretelas', 'preventiva', 'Usuarios', 'Carretelas en la vía', 'Posible presencia de vehículos tirados por animales.', 'Reduce, no toques la bocina cerca del animal y adelanta con espacio.'),
  s('bomberos', 'preventiva', 'Usuarios', 'Salida de carro bomba', 'Cerca hay un cuartel: pueden salir carros de bomberos.', 'Atento a sirenas; no bloquees la salida.'),
  s('ensanche-derecha', 'preventiva', 'Ancho de la vía', 'Ensanchamiento a la derecha', 'La calzada se ensancha por el lado derecho.', 'Atento a la nueva distribución de pistas.'),
  s('ensanche-izquierda', 'preventiva', 'Ancho de la vía', 'Ensanchamiento a la izquierda', 'La calzada se ensancha por el lado izquierdo.', 'Atento a la nueva distribución de pistas.'),
  s('inicio-mediana', 'preventiva', 'Ancho de la vía', 'Inicio de mediana', 'Empieza un separador central entre los dos sentidos.', 'Mantente a la derecha del separador.'),
  s('fin-mediana', 'preventiva', 'Ancho de la vía', 'Fin de mediana', 'Termina el separador central: los dos sentidos vuelven a quedar juntos.', 'Mantente a la derecha; vendrán vehículos de frente.'),
  s('ubicacion-resalto', 'preventiva', 'Superficie y relieve', 'Ubicación de resalto', 'La flecha marca el punto exacto donde está el resalto.', 'Pásalo a baja velocidad.'),
  s('resaltos-sucesivos', 'preventiva', 'Superficie y relieve', 'Resaltos sucesivos', 'Hay varios resaltos seguidos en los próximos metros.', 'Mantén baja velocidad en todo el tramo.'),
  s('gravilla', 'preventiva', 'Superficie y relieve', 'Proyección de gravilla', 'Hay piedras sueltas que los neumáticos pueden lanzar.', 'Reduce y aumenta la distancia con el vehículo de adelante.'),
  s('avalancha', 'preventiva', 'Superficie y relieve', 'Zona de avalancha', 'Puede caer nieve sobre la calzada.', 'No te detengas en la zona y respeta los cierres del camino.'),
  s('desnivel', 'preventiva', 'Superficie y relieve', 'Desnivel severo', 'Hay una diferencia de altura importante al borde de la calzada o entre pistas.', 'Reduce y no te salgas de tu pista.'),
  s('ribera', 'preventiva', 'Clima y entorno', 'Ribera sin protección', 'El camino llega o pasa junto al agua sin barrera.', 'Reduce y mantente lejos del borde.'),
  s('alta-tension', 'preventiva', 'Clima y entorno', 'Cables de alta tensión', 'Hay cables eléctricos cerca o sobre la vía.', 'Cuidado con cargas altas; no te detengas debajo.'),
  s('barreras', 'preventiva', 'Otros', 'Barrera', 'Franjas rojas y blancas que cierran o limitan el paso.', 'No la traspases ni la muevas; busca el desvío.'),
  s('peso-prev', 'preventiva', 'Restricciones', 'Proximidad de peso máximo', 'Más adelante hay un límite de peso.', 'Si tu vehículo pesa más, toma otra ruta.'),
  s('ancho-prev', 'preventiva', 'Restricciones', 'Proximidad de ancho máximo', 'Más adelante hay un paso con ancho limitado.', 'Verifica el ancho de tu vehículo o remolque.'),
  s('largo-prev', 'preventiva', 'Restricciones', 'Proximidad de largo máximo', 'Más adelante hay un límite de largo.', 'Cuenta también el remolque.'),

  /* ===================== TRANSITORIAS ===================== */
  s('hombres-trabajando', 'transitoria', 'Obras', 'Trabajos en la vía', 'Primera señal de una zona de obras. Es la única transitoria de color amarillo; las siguientes son naranjas.', 'Reduce: puede haber personas trabajando, maquinaria, arena o ripio.'),
  s('fin-trabajos', 'transitoria', 'Obras', 'Fin trabajos en la vía', 'Termina la zona de obras.', 'Retoma la velocidad normal de la vía con precaución.'),
  s('banderero', 'transitoria', 'Obras', 'Banderero adelante', 'Una persona regula el tránsito con una bandera o paleta PARE/SIGA.', 'Obedece sus indicaciones.'),
  s('maquinaria-vial', 'transitoria', 'Obras', 'Tránsito de maquinaria', 'Maquinaria pesada trabajando o ingresando a la calzada.', 'Reduce y mantén distancia.'),
  s('desvio-derecha', 'transitoria', 'Desvíos', 'Desvío a la derecha', 'El tránsito se desvía hacia la derecha.', 'Sigue el desvío señalizado.'),
  s('desvio-izquierda', 'transitoria', 'Desvíos', 'Desvío a la izquierda', 'El tránsito se desvía hacia la izquierda.', 'Sigue el desvío señalizado.'),
  s('proximidad-desvio', 'transitoria', 'Desvíos', 'Proximidad de desvío', 'Indica a cuántos metros comienza un desvío.', 'Reduce y prepárate para cambiar de ruta o de pista.'),
  s('fin-desvio', 'transitoria', 'Desvíos', 'Fin de desvío', 'Termina el desvío y vuelves a la ruta habitual.', 'Atento a la reincorporación de pistas.'),
  s('obra-curva', 'transitoria', 'Peligros en obras', 'Curva a la derecha (en obras)', 'El trazado provisorio gira a la derecha.', 'Reduce: la curva puede ser más cerrada que la del camino habitual.'),
  s('obra-curva-muy-cerrada', 'transitoria', 'Peligros en obras', 'Curva muy cerrada a la izquierda (en obras)', 'El trazado provisorio tiene una curva en U a la izquierda.', 'Reduce al mínimo antes de entrar.'),
  s('obra-baden', 'transitoria', 'Peligros en obras', 'Badén (en obras)', 'Hay una depresión en la calzada por los trabajos.', 'Pásala a baja velocidad.'),
  s('obra-ancho', 'transitoria', 'Peligros en obras', 'Ancho máximo (en obras)', 'La obra deja un paso con el ancho indicado.', 'Si tu vehículo es más ancho, usa el desvío.'),
  s('obra-derrumbes', 'transitoria', 'Peligros en obras', 'Zona de derrumbes (en obras)', 'Los trabajos pueden provocar caída de material.', 'No te detengas en la zona.'),
  s('obra-gravilla', 'transitoria', 'Peligros en obras', 'Proyección de gravilla (en obras)', 'Hay material suelto que puede saltar.', 'Reduce y aumenta la distancia.'),
  s('obra-peligro', 'transitoria', 'Peligros en obras', 'Peligro (en obras)', 'Advierte un peligro temporal que no tiene una señal propia.', 'Reduce y extrema la atención.'),

  /* ===================== INFORMATIVAS ===================== */
  s('destino', 'informativa', 'Rutas y destinos', 'Señal de dirección', 'Indica la dirección hacia ciudades o lugares.', 'Elige tu pista con anticipación según tu destino.'),
  s('distancia', 'informativa', 'Rutas y destinos', 'Señal de confirmación (distancias)', 'Confirma la ruta e indica los kilómetros que faltan a los próximos destinos.', 'Úsala para planificar paradas y combustible.'),
  s('autopista-inicio', 'informativa', 'Rutas y destinos', 'Inicio de autopista', 'Comienza una autopista: aplican sus reglas (sin peatones, sin retroceder, sin virar en U).', 'Respeta la velocidad señalizada; la pista izquierda es para adelantar. En autopistas y autovías las señales informativas son azules.'),
  s('tag', 'informativa', 'Rutas y destinos', 'Autopista con televía (TAG)', 'Vía con cobro electrónico de peaje por pórtico.', 'Necesitas TAG (televía) habilitado o un pase diario.'),
  s('peaje', 'informativa', 'Rutas y destinos', 'Peaje', 'Se aproxima una plaza de peaje.', 'Reduce y elige la cabina correspondiente (manual o TAG).'),
  s('servicio-hospital', 'informativa', 'Servicios', 'Primeros auxilios / hospital', 'Hay un centro de salud o puesto de primeros auxilios cerca.', 'Evita ruidos; atento a ambulancias.'),
  s('servicio-telefono', 'informativa', 'Servicios', 'Teléfono de emergencia', 'Teléfono o poste SOS disponible.', 'Úsalo en caso de emergencia en carretera.'),
  s('servicio-combustible', 'informativa', 'Servicios', 'Estación de servicio', 'Combustible disponible.', 'Planifica tu carga.', { t: 'servicio', g: 'combustible' }),
  s('servicio-restaurant', 'informativa', 'Servicios', 'Alimentación / restaurante', 'Servicio de alimentación.', 'Buen lugar para descansar en viajes largos.'),
  s('servicio-hotel', 'informativa', 'Servicios', 'Alojamiento', 'Hotel o alojamiento cercano.', '—'),
  s('servicio-informacion', 'informativa', 'Servicios', 'Información turística', 'Oficina de información.', '—', { t: 'servicio', texto: '?' }),
  s('aeropuerto', 'informativa', 'Rutas y destinos', 'Aeropuerto', 'Dirección hacia un aeropuerto.', 'Sigue la señalización hacia el terminal.'),
  s('ruta-alternativa', 'informativa', 'Rutas y destinos', 'Ruta alternativa', 'Muestra en un croquis por dónde llegar cuando un viraje no está permitido.', 'Sigue el recorrido dibujado.'),
  s('salida-inmediata', 'informativa', 'Rutas y destinos', 'Salida inmediata', 'Marca el punto donde está la salida, con su número.', 'Sal solo si ya estás en la pista correcta; si la pasaste, sigue hasta la próxima.'),
  s('balizas-acercamiento', 'informativa', 'Rutas y destinos', 'Balizas de acercamiento', 'Cuentan los metros que faltan para la salida: 300, 200 y 100.', 'Ubícate en la pista de salida antes de la última.'),
  s('salida-lateral', 'informativa', 'Rutas y destinos', 'Salida lateral derecha', 'Hay una salida de la autopista por la derecha.', 'Si vas a salir, cámbiate con anticipación y reduce en la pista de desaceleración.'),
  s('localizacion', 'informativa', 'Rutas y destinos', 'Señal de localización', 'Nombra el lugar al que estás llegando: un puente, una ciudad, un aeropuerto.', 'Úsala para confirmar dónde estás.'),
  s('nombre-calle', 'informativa', 'Rutas y destinos', 'Nombre y numeración de calle', 'Indica el nombre de la calle y la numeración de esa cuadra.', 'Úsala para orientarte sin detenerte en la calzada.'),
  s('escudo-ruta', 'informativa', 'Rutas y destinos', 'Escudo de numeración de caminos', 'Indica el número de la ruta por la que circulas.', 'Compáralo con el de tu mapa.'),
  s('autopista-fin', 'informativa', 'Rutas y destinos', 'Fin de autopista', 'Termina la autopista: puede haber cruces, semáforos y peatones.', 'Reduce a la velocidad de la nueva vía.'),
  s('autopista-retorno', 'informativa', 'Rutas y destinos', 'Retorno en autopista', 'Indica dónde puedes volver en sentido contrario.', 'Úsalo en vez de virar en U, que está prohibido.'),
  s('parada-mixta', 'informativa', 'Vías y control', 'Parada mixta', 'Parada compartida por distintos tipos de transporte público.', 'No te detengas ni estaciones; atento a peatones.'),
  s('pista-solo-buses', 'informativa', 'Vías y control', 'Pista solo buses', 'Indica qué pista está reservada para buses.', 'Circula por las demás pistas.'),
  s('control-fotografico', 'informativa', 'Vías y control', 'Zona de control fotográfico', 'En la zona se registran infracciones con cámaras.', 'Respeta la velocidad y las señales, con o sin cámara.'),
  s('control-camara', 'informativa', 'Vías y control', 'Control de velocidad con cámara', 'Más adelante se controla la velocidad de forma automática.', 'Circula dentro del límite durante todo el tramo.'),
  s('zona-30-inicio', 'informativa', 'Vías y control', 'Inicio de zona 30', 'Comienza un sector donde conviven autos, ciclistas y peatones a 30 km/h como máximo.', 'Baja a 30 km/h o menos.'),
  s('zona-30-fin', 'informativa', 'Vías y control', 'Fin de zona 30', 'Termina la zona 30.', 'Vuelve a regir el límite de la vía.'),
  s('espera-ciclos', 'informativa', 'Ciclistas y motos', 'Zona de espera de ciclistas', 'En el semáforo hay un espacio adelantado para ciclistas.', 'Detente antes de la primera línea y déjalo libre.'),
  s('espera-motos', 'informativa', 'Ciclistas y motos', 'Zona de espera de motos', 'En el semáforo hay un espacio adelantado para motos.', 'Detente antes de la primera línea y déjalo libre.'),
  s('espera-ciclos-virar', 'informativa', 'Ciclistas y motos', 'Zona de espera para virar (ciclistas)', 'Indica a los ciclistas dónde esperar para virar en dos tiempos.', 'Atento: habrá ciclistas detenidos dentro del cruce.'),
  s('ciclobanda-inicio', 'informativa', 'Ciclistas y motos', 'Inicio de ciclobanda', 'Comienza una franja para bicicletas en la calzada, separada por demarcación.', 'No circules ni estaciones sobre ella.'),
  s('ciclobanda-fin', 'informativa', 'Ciclistas y motos', 'Fin de ciclobanda', 'Termina la franja para bicicletas.', 'Espera ciclistas que se incorporan a tu pista.'),
  s('ciclovia-fin', 'informativa', 'Ciclistas y motos', 'Fin de ciclovía', 'Termina la ciclovía.', 'Espera ciclistas que se incorporan a la calzada.'),
  s('ciclocalle', 'informativa', 'Ciclistas y motos', 'Ciclocalle', 'Calle donde autos y bicicletas comparten la misma pista.', 'Circula lento detrás del ciclista; adelanta solo dejando 1,5 m.'),
  s('telefono-publico', 'informativa', 'Servicios', 'Teléfono público', 'Hay un teléfono público cerca.', 'Para emergencias en autopista busca el poste SOS.'),
  s('servicio-banos', 'informativa', 'Servicios', 'Servicios higiénicos', 'Hay baños disponibles.', 'Aprovecha para descansar en viajes largos.'),
  s('turismo-acantilado', 'informativa', 'Turismo', 'Acantilado', 'Atractivo turístico: acantilado.', 'Estaciona solo en lugares habilitados.'),
  s('turismo-casino', 'informativa', 'Turismo', 'Casino', 'Atractivo turístico: casino.', 'Si bebes, no conduzcas.'),
  s('turismo-cabalgata', 'informativa', 'Turismo', 'Cabalgata', 'Lugar para andar a caballo.', 'Atento a caballos cerca de la vía.'),
  s('turismo-artesania', 'informativa', 'Turismo', 'Artesanía', 'Lugar de venta de artesanía.', 'Estaciona fuera de la calzada.'),
  s('turismo-buceo', 'informativa', 'Turismo', 'Buceo', 'Lugar para bucear.', 'Sigue la señalización hasta el acceso.'),
  s('turismo-canopy', 'informativa', 'Turismo', 'Canopy / tirolesa', 'Lugar para practicar canopy.', 'Sigue la señalización hasta el acceso.'),

  /* ===================== DEMARCACIONES ===================== */
  s('linea-continua', 'demarcacion', 'Líneas longitudinales', 'Línea central continua', 'Línea blanca que separa flujos e indica que no hay condiciones seguras para traspasarla (curva, cambio de rasante).', 'No la cruces ni adelantes sobre ella.'),
  s('tachas-rojas', 'demarcacion', 'Líneas longitudinales', 'Línea continua con tachas rojas', 'Las tachas reflectantes rojas refuerzan una línea continua: no se puede traspasar.', 'No la cruces. Las tachas blancas, en cambio, acompañan líneas segmentadas.', { t: 'pavimento', d: 'tachas-rojas' }),
  s('linea-amarilla-montana', 'demarcacion', 'Líneas longitudinales', 'Demarcación amarilla en montaña', 'En caminos de montaña donde nieva con frecuencia, el eje y los bordes pueden ser amarillos para verse sobre la nieve.', 'Respétalas igual que las blancas: continua no se cruza, segmentada sí.'),
  s('zona-espera-motos', 'demarcacion', 'Cruces', 'Zona de espera adelantada para ciclos y motos', 'Espacio entre la línea de detención y el paso peatonal, en cruces con semáforo, reservado para ciclos y motocicletas.', 'Si conduces un auto, detente antes de la primera línea; no invadas esa zona.'),
  s('linea-segmentada', 'demarcacion', 'Líneas longitudinales', 'Línea central segmentada', 'Línea blanca que separa flujos; se puede traspasar (puede llevar tachas blancas).', 'Puedes cruzarla para adelantar o cambiar de pista avisando antes y solo si no pones en riesgo a nadie.'),
  s('doble-continua', 'demarcacion', 'Líneas longitudinales', 'Doble línea continua', 'Prohibición absoluta de cruzar en ambos sentidos.', 'Nunca la cruces.', { t: 'pavimento', d: 'doble-continua' }),
  s('linea-mixta', 'demarcacion', 'Líneas longitudinales', 'Línea mixta (continua y segmentada)', 'Puede cruzarla solo quien tiene la línea segmentada de su lado.', 'Si la continua está a tu lado, no la cruces.'),
  s('linea-pistas', 'demarcacion', 'Líneas longitudinales', 'Línea de pistas (mismo sentido)', 'Separa pistas del mismo sentido.', 'Cámbiate de pista solo con señalización y revisando el punto ciego.', { t: 'pavimento', d: 'linea-pista' }),
  s('linea-borde', 'demarcacion', 'Líneas longitudinales', 'Línea de borde de calzada', 'Marca el límite de la calzada con la berma.', 'No circules por la berma; úsala solo en emergencias.', { t: 'pavimento', d: 'linea-borde' }),
  s('linea-detencion', 'demarcacion', 'Líneas transversales', 'Línea de detención', 'Indica dónde detenerse ante un PARE o un semáforo en rojo.', 'Detente antes de ella, sin pisarla.', { t: 'pavimento', d: 'linea-detencion' }),
  s('linea-ceda', 'demarcacion', 'Líneas transversales', 'Línea de CEDA EL PASO', 'Triángulos que indican dónde ceder el paso.', 'Reduce y detente antes de ella si es necesario.', { t: 'pavimento', d: 'linea-ceda' }),
  s('paso-cebra', 'demarcacion', 'Cruces', 'Paso peatonal (cebra)', 'Paso de peatones sin semáforo: el peatón tiene preferencia.', 'Detente y deja cruzar a los peatones.'),
  s('cruce-semaforizado', 'demarcacion', 'Cruces', 'Cruce peatonal semaforizado', 'Dos líneas paralelas delimitan el cruce en intersecciones con semáforo.', 'No te detengas sobre el cruce; respeta el semáforo.', { t: 'pavimento', d: 'cruce-semaforizado' }),
  s('flecha-recto', 'demarcacion', 'Flechas y leyendas', 'Flecha: seguir derecho', 'Desde esa pista solo se puede seguir de frente.', 'Elige la pista según tu dirección antes de la intersección.', { t: 'pavimento', d: 'flecha-recto' }),
  s('flecha-viraje', 'demarcacion', 'Flechas y leyendas', 'Flecha de viraje', 'Desde esa pista se debe virar en el sentido indicado.', 'Si no vas a virar, cámbiate de pista con anticipación.', { t: 'pavimento', d: 'flecha-viraje' }),
  s('flecha-combinada', 'demarcacion', 'Flechas y leyendas', 'Flecha combinada', 'Desde esa pista puedes seguir derecho o virar.', 'Señaliza si vas a virar.', { t: 'pavimento', d: 'flecha-combinada' }),
  s('leyenda-pare', 'demarcacion', 'Flechas y leyendas', 'Leyenda PARE', 'Refuerza una señal PARE.', 'Detente completamente en la línea.', { t: 'pavimento', d: 'leyenda-pare' }),
  s('leyenda-lento', 'demarcacion', 'Flechas y leyendas', 'Leyenda LENTO', 'Advierte reducir la velocidad (zonas escolares, curvas).', 'Reduce la velocidad.'),
  s('achurado', 'demarcacion', 'Zonas', 'Achurado', 'Zona donde no se puede circular ni detenerse (separa flujos o canaliza).', 'No circules ni te estaciones sobre ella.'),
  s('ciclovia-demarcada', 'demarcacion', 'Zonas', 'Ciclovía demarcada', 'Espacio exclusivo para ciclistas en la calzada o vereda.', 'No circules, te detengas ni estaciones en ella.', { t: 'pavimento', d: 'ciclovia' }),
  s('pista-solo-bus', 'demarcacion', 'Zonas', 'Pista SOLO BUS', 'Pista reservada para buses.', 'No circules por ella en los horarios indicados.', { t: 'pavimento', d: 'solo-bus' }),
  s('estacionamiento-demarcado', 'demarcacion', 'Zonas', 'Estacionamientos demarcados', 'Delimitan cada espacio para estacionar.', 'Estaciona dentro de las líneas, sin ocupar dos espacios.', { t: 'pavimento', d: 'estacionamiento-lineas' }),
  s('solera-amarilla', 'demarcacion', 'Zonas', 'Solera pintada de amarillo', 'Indica prohibición de estacionar junto a ella.', 'No estaciones en ese tramo.', { t: 'pavimento', d: 'solera-amarilla' }),
  s('zona-no-detencion', 'demarcacion', 'Zonas', 'No bloquear cruce (cuadrícula amarilla)', 'Cuadrícula amarilla: no puedes quedar detenido sobre ella.', 'No entres si no puedes salir; deja libre la intersección.'),
  s('pista-emergencia', 'demarcacion', 'Zonas', 'Pista para vehículos de emergencia (SOS)', 'Pista prioritaria para ambulancias, bomberos y policía.', 'Si vas por ella, abandónala apenas puedas hacerlo de forma segura.'),

  /* ===================== SEMÁFOROS ===================== */
  s('sem-rojo', 'semaforo', 'Vehiculares', 'Luz roja', 'Obliga a detenerse antes de la línea de detención.', 'Detente y espera la luz verde. Pasar con roja es infracción gravísima.'),
  s('sem-amarillo', 'semaforo', 'Vehiculares', 'Luz amarilla', 'Advierte que la luz roja aparecerá enseguida.', 'Detente si puedes hacerlo con seguridad; no aceleres para pasar.'),
  s('sem-verde', 'semaforo', 'Vehiculares', 'Luz verde', 'Permite avanzar.', 'Avanza con precaución, cediendo a peatones al virar y sin bloquear el cruce.'),
  s('sem-flecha-verde', 'semaforo', 'Vehiculares', 'Luz roja y flecha verde', 'Puedes entrar al cruce solo para seguir la dirección de la flecha.', 'Avanza con cuidado en esa dirección y cede el paso a peatones y a quienes ya circulan.'),
  s('sem-flecha-izq', 'semaforo', 'Vehiculares', 'Flecha verde a la izquierda', 'Viraje a la izquierda protegido.', 'Vira con precaución; el tránsito contrario está detenido.', { t: 'semaforo', on: ['flecha'] }),
  s('sem-amarillo-intermitente', 'semaforo', 'Vehiculares', 'Amarillo intermitente', 'Precaución: el semáforo no regula la intersección.', 'Reduce y cruza con precaución respetando la preferencia de paso.', { t: 'semaforo', on: ['amarillo'], parpadea: true }),
  s('sem-rojo-intermitente', 'semaforo', 'Vehiculares', 'Rojo intermitente', 'Indica CEDA EL PASO.', 'Puedes continuar una vez que verifiques que no se aproximan vehículos por la otra vía que hagan riesgoso cruzar.', { t: 'semaforo', on: ['rojo'], parpadea: true }),
  s('sem-apagado', 'semaforo', 'Vehiculares', 'Semáforo apagado', 'El semáforo no funciona.', 'Cruza con extrema precaución respetando las señales verticales; si no hay, aplica la regla de preferencia (derecha).', { t: 'semaforo', on: [] }),
  s('sem-peatonal-rojo', 'semaforo', 'Peatonales', 'Semáforo peatonal en rojo', 'Los peatones no deben cruzar.', 'Como conductor, igual atento a peatones rezagados.', { t: 'semaforo', modo: 'peatonal', on: ['rojo'] }),
  s('sem-peatonal-verde', 'semaforo', 'Peatonales', 'Semáforo peatonal en verde', 'Los peatones pueden cruzar.', 'Si viras, cede el paso a quienes cruzan.'),
  s('sem-peatonal-intermitente', 'semaforo', 'Peatonales', 'Verde peatonal intermitente', 'Quedan pocos segundos: quien no empezó a cruzar debe esperar.', 'Atento a peatones que se apuran.', { t: 'semaforo', modo: 'peatonal', on: ['verde'], parpadea: true }),
  s('sem-ciclista', 'semaforo', 'Ciclistas', 'Semáforo para ciclistas', 'Cabezal propio para quienes cruzan por una ciclovía.', 'Si viras, aunque tengas luz verde, los ciclistas que cruzan tienen la preferencia.'),
  s('sem-flechas', 'semaforo', 'Vehiculares', 'Semáforo con flechas en verde', 'Solo puedes avanzar en las direcciones cuyas flechas están encendidas.', 'En el dibujo: seguir derecho o virar a la derecha, con precaución.'),
  s('sem-ferroviario', 'semaforo', 'Ferroviarios', 'Semáforo de cruce ferroviario', 'La luz roja advierte que se acerca un tren. La blanca indica que no viene ninguno, pero el sistema puede fallar.', 'Con roja, detente. Con blanca, igual mira y comprueba que el cruce esté despejado.'),

  /* ===================== CARABINEROS ===================== */
  s('carab-brazo-arriba', 'carabinero', 'Posiciones', 'Carabinero con el brazo en alto', 'Advertencia: está por cambiar la preferencia de paso.', 'Si tenías vía libre, detente. Si estabas detenido, prepárate para avanzar cuando se ponga de costado.'),
  s('carab-frente', 'carabinero', 'Posiciones', 'Carabinero de frente o de espalda', 'Si lo ves de frente o de espalda, indica detención.', 'Detente antes del cruce y espera.'),
  s('carab-costado', 'carabinero', 'Posiciones', 'Carabinero de costado', 'Si lo ves de costado, te autoriza a avanzar.', 'Avanza con precaución, aunque el semáforo indique otra cosa.'),

  /* ===================== TABLERO ===================== */
  s('tab-aceite', 'tablero', 'Rojos: detente', 'Presión de aceite', 'Baja presión o bajo nivel de aceite del motor.', 'Detente apenas sea seguro y apaga el motor; seguir puede dañarlo gravemente.'),
  s('tab-temperatura', 'tablero', 'Rojos: detente', 'Temperatura del motor', 'El refrigerante está demasiado caliente.', 'Detente, apaga el motor y espera a que enfríe. No abras el depósito en caliente.', tab('t-temperatura', 'rojo')),
  s('tab-bateria', 'tablero', 'Rojos: detente', 'Sistema de carga / batería', 'La batería no se está cargando (alternador o correa).', 'Apaga consumos y dirígete pronto a un taller; el auto puede detenerse.'),
  s('tab-frenos', 'tablero', 'Rojos: detente', 'Freno de mano puesto o falla de frenos', 'El freno de mano está puesto o falta líquido de frenos. Es el símbolo que el libro muestra para el freno de mano.', 'Suelta el freno de mano. Si sigue encendido, detente con cuidado y revisa el sistema de frenos.'),
  s('tab-freno-mano', 'tablero', 'Rojos: detente', 'Freno de estacionamiento (P)', 'Variante con la letra P: el freno de estacionamiento está aplicado.', 'Suéltalo antes de avanzar. Si sigue encendido, revisa.', tab('t-freno-mano', 'rojo')),
  s('tab-airbag', 'tablero', 'Rojos: detente', 'Airbag', 'Falla en el sistema de airbags.', 'Revisa en taller: puede que no se activen en un choque.'),
  s('tab-cinturon', 'tablero', 'Rojos: detente', 'Cinturón no abrochado', 'Algún ocupante no lleva el cinturón.', 'Abróchalo antes de partir. Es obligatorio para todos.', tab('t-cinturon', 'rojo')),
  s('tab-puerta', 'tablero', 'Rojos: detente', 'Puerta abierta', 'Una puerta no está bien cerrada.', 'Detente y ciérrala.', tab('t-puerta', 'rojo')),
  s('tab-capo', 'tablero', 'Rojos: detente', 'Capó o maletero abierto', 'El capó o el portalón no está cerrado.', 'Detente y ciérralo; puede abrirse en marcha.', tab('t-capo', 'rojo')),
  s('tab-direccion', 'tablero', 'Rojos: detente', 'Dirección asistida', 'Falla en la dirección asistida.', 'El volante se pondrá duro; reduce y revisa.', tab('t-volante', 'rojo')),
  s('tab-motor', 'tablero', 'Ámbar: revisa pronto', 'Falla del motor (check engine)', 'El sistema detectó un problema de motor o emisiones.', 'Revisa pronto en taller. Si parpadea, reduce la carga y revisa de inmediato.', tab('t-motor', 'ambar')),
  s('tab-abs', 'tablero', 'Ámbar: revisa pronto', 'ABS', 'Falla del sistema antibloqueo de frenos.', 'Los frenos funcionan, pero sin ABS. Frena con más suavidad y revisa.'),
  s('tab-esp', 'tablero', 'Ámbar: revisa pronto', 'Control de estabilidad (ESP)', 'Encendido fijo: falla o sistema desactivado. Parpadeando: está actuando.', 'Si parpadea, estás perdiendo adherencia: reduce la velocidad.', tab('t-esp', 'ambar')),
  s('tab-presion', 'tablero', 'Ámbar: revisa pronto', 'Presión de neumáticos', 'Algún neumático tiene baja presión. El libro lo dibuja en rojo; en la mayoría de los autos es ámbar.', 'Revisa y ajusta la presión en frío; inspecciona si hay pinchazo.'),
  s('tab-combustible', 'tablero', 'Ámbar: revisa pronto', 'Reserva de combustible', 'Queda poco combustible.', 'Carga lo antes posible.', tab('t-combustible', 'ambar')),
  s('tab-bujias', 'tablero', 'Ámbar: revisa pronto', 'Precalentamiento (diésel)', 'Las bujías de precalentamiento están actuando.', 'Espera a que se apague antes de arrancar.', tab('t-bujias', 'ambar')),
  s('tab-dpf', 'tablero', 'Ámbar: revisa pronto', 'Filtro de partículas', 'El filtro de partículas (diésel) está saturado.', 'Conduce a velocidad constante en carretera o revisa en taller.', tab('t-dpf', 'ambar')),
  s('tab-agua-diesel', 'tablero', 'Ámbar: revisa pronto', 'Agua en el filtro de combustible', 'Se acumuló agua en el filtro (diésel).', 'Haz drenar el filtro pronto.', tab('t-agua-diesel', 'ambar')),
  s('tab-lavaparabrisas', 'tablero', 'Ámbar: revisa pronto', 'Nivel de líquido limpiaparabrisas', 'Queda poco líquido.', 'Rellena el depósito.', tab('t-lavaparabrisas', 'ambar')),
  s('tab-pastillas', 'tablero', 'Ámbar: revisa pronto', 'Desgaste de pastillas de freno', 'Las pastillas están gastadas.', 'Cámbialas pronto.'),
  s('tab-neblinero-tras', 'tablero', 'Ámbar: revisa pronto', 'Neblinero trasero encendido', 'La luz antiniebla trasera está encendida.', 'Úsala solo con niebla densa; encandila al de atrás.', tab('t-neblinero-tras', 'ambar')),
  s('tab-mantencion', 'tablero', 'Ámbar: revisa pronto', 'Mantención programada', 'Llegó el momento de la mantención.', 'Agenda la mantención.', tab('t-mantencion', 'ambar')),
  s('tab-transmision', 'tablero', 'Ámbar: revisa pronto', 'Falla de transmisión', 'Problema en la caja de cambios automática.', 'Revisa en taller pronto.', tab('t-transmision', 'ambar')),
  s('tab-inmovilizador', 'tablero', 'Ámbar: revisa pronto', 'Inmovilizador / llave', 'El auto no reconoce la llave.', 'Acerca la llave o revisa su batería.', tab('t-inmovilizador', 'ambar')),
  s('tab-tortuga', 'tablero', 'Ámbar: revisa pronto', 'Potencia reducida (eléctrico)', 'El vehículo limita la potencia (batería baja o temperatura).', 'Busca un lugar para cargar o revisar.', tab('t-tortuga', 'ambar')),
  s('tab-bajas', 'tablero', 'Verde y azul: informan', 'Luces bajas encendidas', 'Las luces bajas (de cruce) están encendidas.', 'Es la luz normal de noche y con visibilidad reducida.'),
  s('tab-altas', 'tablero', 'Verde y azul: informan', 'Luces altas encendidas', 'Las luces altas (largas) están encendidas.', 'Cámbialas a bajas al cruzarte o seguir a otro vehículo.'),
  s('tab-intermitentes', 'tablero', 'Verde y azul: informan', 'Intermitentes', 'Indicadores de viraje o balizas en funcionamiento.', 'Si siguen parpadeando tras virar, apágalos.', tab('t-intermitentes', 'verde')),
  s('tab-posicion', 'tablero', 'Verde y azul: informan', 'Luces de posición', 'Luces de posición (estacionamiento) encendidas.', 'No bastan para conducir de noche.'),
  s('tab-neblinero-del', 'tablero', 'Verde y azul: informan', 'Neblineros delanteros', 'Luces neblineras encendidas. El libro las dibuja en ámbar; en muchos autos el testigo delantero es verde.', 'Úsalas con niebla, junto a las luces bajas.'),
  s('tab-crucero', 'tablero', 'Verde y azul: informan', 'Control crucero', 'El control de velocidad crucero está activo.', 'No lo uses con lluvia intensa ni tránsito denso.', tab('t-crucero', 'verde')),
  s('tab-eco', 'tablero', 'Verde y azul: informan', 'Modo ECO', 'Modo de conducción eficiente activo.', '—', tab('t-eco', 'verde')),
  s('tab-ready', 'tablero', 'Verde y azul: informan', 'READY (eléctrico)', 'El vehículo eléctrico está encendido y listo para moverse, aunque no haga ruido.', 'Trátalo como un auto en marcha.', tab('t-ready', 'verde')),
  s('tab-enchufe', 'tablero', 'Verde y azul: informan', 'Cable de carga conectado', 'El vehículo eléctrico está conectado a la carga.', 'Desconecta antes de intentar moverte.', tab('t-enchufe', 'verde')),
  s('tab-balizas', 'tablero', 'Rojos: detente', 'Luces de advertencia de peligro (balizas)', 'Los cuatro intermitentes están funcionando a la vez.', 'Úsalas solo mientras obstruyes el paso o adviertes un peligro; apágalas después.'),
  s('tab-averia-luces', 'tablero', 'Ámbar: revisa pronto', 'Avería de luces exteriores', 'Alguna ampolleta exterior no funciona.', 'Revisa focos, frenos e intermitentes y cambia la quemada cuanto antes.'),

  /* ===================== LUCES ===================== */
  s('luz-posicion', 'luces', 'Luces delanteras', 'Luces de posición', 'Indican la presencia y el ancho del vehículo.', 'Úsalas estacionado en lugares oscuros; para conducir de noche usa las bajas.', { t: 'luces', modo: 'posicion' }),
  s('luz-bajas', 'luces', 'Luces delanteras', 'Luces bajas (de cruce)', 'Iluminan la vía sin encandilar a los demás.', 'Úsalas de noche, al cruzarte con otros, en túneles y con lluvia.', { t: 'luces', modo: 'bajas' }),
  s('luz-altas', 'luces', 'Luces delanteras', 'Luces altas (largas)', 'Iluminan a gran distancia.', 'Solo en vías oscuras sin otros vehículos cerca. Cámbialas a bajas al cruzarte o al seguir a otro.', { t: 'luces', modo: 'altas' }),
  s('luz-destello', 'luces', 'Luces delanteras', 'Destello de luces', 'Breve encendido de las altas para advertir tu presencia.', 'Úsalo con moderación, sin encandilar.', { t: 'luces', modo: 'destello' }),
  s('luz-neblinero-del', 'luces', 'Luces delanteras', 'Neblineros delanteros', 'Iluminan bajo y ancho con niebla.', 'Solo con niebla, lluvia intensa o polvo, junto con las bajas.', { t: 'luces', modo: 'neblinero-del' }),
  s('luz-freno', 'luces', 'Luces traseras', 'Luces de freno', 'Avisan que estás frenando.', 'Revisa que funcionen; un choque por alcance es frecuente si fallan.', { t: 'luces', modo: 'freno' }),
  s('luz-intermitente-izq', 'luces', 'Luces traseras', 'Intermitente izquierdo', 'Anuncia viraje o cambio de pista a la izquierda.', 'Señaliza con anticipación y apágalo al terminar.', { t: 'luces', modo: 'intermitente-izq' }),
  s('luz-intermitente-der', 'luces', 'Luces traseras', 'Intermitente derecho', 'Anuncia viraje o cambio de pista a la derecha.', 'Señaliza con anticipación y apágalo al terminar.', { t: 'luces', modo: 'intermitente-der' }),
  s('luz-balizas', 'luces', 'Luces traseras', 'Luces de emergencia (balizas)', 'Todos los intermitentes a la vez: vehículo detenido por emergencia.', 'Úsalas al detenerte por panne o peligro; no para estacionar en lugares prohibidos.', { t: 'luces', modo: 'balizas' }),
  s('luz-retroceso', 'luces', 'Luces traseras', 'Luz de retroceso', 'Indica que el vehículo va a retroceder.', 'Atento si la ves encendida en el auto de adelante.', { t: 'luces', modo: 'retroceso' }),
  s('luz-neblinero-tras', 'luces', 'Luces traseras', 'Neblinero trasero', 'Luz roja intensa para ser visto con niebla densa.', 'Apágalo cuando mejore la visibilidad: encandila.', { t: 'luces', modo: 'neblinero-tras' }),

  /* ===================== CONDUCTOR ===================== */
  s('brazo-viraje-izq', 'conductor', 'Señales con el brazo', 'Viraje a la izquierda (brazo)', 'Brazo izquierdo extendido horizontalmente por la ventana.', 'Úsala si fallan los intermitentes.'),
  s('brazo-viraje-der', 'conductor', 'Señales con el brazo', 'Viraje a la derecha (brazo)', 'Brazo izquierdo doblado hacia arriba.', 'Úsala si fallan los intermitentes.'),
  s('brazo-detencion', 'conductor', 'Señales con el brazo', 'Detención o reducción de velocidad (brazo)', 'Brazo izquierdo doblado hacia abajo.', 'Úsala si fallan las luces de freno.'),
  s('bocina-uso', 'conductor', 'Bocina', 'Uso de la bocina', 'Solo para advertir un peligro y evitar un siniestro.', 'No la uses para saludar, apurar ni protestar.', { t: 'figura', g: 'bocina' })
];

export const senalPorId = (id: string) => SENALES.find((x) => x.id === id);
export const senalesDe = (cat: CategoriaId) => SENALES.filter((x) => x.cat === cat);
export const categoriaPorId = (id: string) => CATEGORIAS.find((c) => c.id === id);
