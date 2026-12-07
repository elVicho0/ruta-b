/**
 * Banco de preguntas propio, redactado a partir de los apuntes de estudio (capitulos.ts).
 * El banco oficial del examen es confidencial: estas preguntas entrenan los mismos temas y el mismo formato.
 * `correctas` contiene los índices de las opciones correctas (más de uno = "selecciona todas las correctas").
 */

export interface Pregunta {
  id: string;
  cap: string;
  texto: string;
  opciones: string[];
  correctas: number[];
  explicacion: string;
  doble?: boolean;
  senal?: string;
  /** Se resuelve con una operación (distancias, tiempos, velocidades) */
  calculo?: boolean;
}

let n = 0;

/**
 * Rota las alternativas para que la correcta no caiga casi siempre en la misma letra.
 * Al redactar, la correcta quedó muy seguido en la B; aquí se reparte de forma determinista
 * (mismo resultado en cada carga) entre A, B, C y D. Las pantallas de práctica y simulacro
 * además barajan el orden al mostrar cada pregunta.
 */
const repartir = (num: number, opciones: string[], correctas: number[]) => {
  const len = opciones.length;
  const destino = (num * 7 + 3) % len; // posición donde debe quedar la (primera) correcta
  const k = (((correctas[0] - destino) % len) + len) % len;
  return {
    opciones: opciones.map((_, j) => opciones[(j + k) % len]),
    correctas: correctas.map((c) => (((c - k) % len) + len) % len).sort((a, b) => a - b)
  };
};

const p = (
  cap: string,
  texto: string,
  opciones: string[],
  correctas: number | number[],
  explicacion: string,
  extra: Partial<Pick<Pregunta, 'doble' | 'senal' | 'calculo'>> = {}
): Pregunta => {
  const num = ++n;
  return {
    id: `p${String(num).padStart(3, '0')}`,
    cap,
    texto,
    ...repartir(num, opciones, Array.isArray(correctas) ? correctas : [correctas]),
    explicacion,
    ...extra
  };
};

const D = { doble: true } as const;
const C = { calculo: true } as const;
const DC = { doble: true, calculo: true } as const;

export const PREGUNTAS: Pregunta[] = [
  /* ---------- 1. Licencias y documentos ---------- */
  p('licencias', '¿Qué vehículos puedes conducir con una licencia clase B?', [
    'Vehículos de hasta 9 asientos para transporte particular, o de carga de hasta 3.500 kg de peso bruto',
    'Taxis y vehículos de transporte remunerado de pasajeros',
    'Motocicletas de cualquier cilindrada',
    'Camiones de cualquier peso, siempre que sean particulares'
  ], 0, 'La clase B cubre vehículos de 3 o 4 ruedas para transporte particular de hasta 9 asientos (incluido el conductor) y vehículos de carga de hasta 3.500 kg de peso bruto vehicular.'),
  p('licencias', '¿Qué edad mínima exige la ley para obtener la licencia clase B sin requisitos adicionales?', ['16 años', '17 años', '18 años', '21 años'], 2,
    'La edad general es 18 años. Con 17 años se puede obtener solo con curso en escuela de conductores y autorización de los padres, conduciendo acompañado hasta cumplir 18.'),
  p('licencias', 'Una persona de 17 años obtuvo su licencia clase B tras aprobar una escuela de conductores. ¿Qué condición debe cumplir al conducir?', [
    'Ninguna, tiene los mismos derechos que cualquier conductor',
    'Debe ir acompañada por un adulto con licencia hasta cumplir 18 años',
    'Solo puede conducir de día',
    'Solo puede conducir dentro de su comuna'
  ], 1, 'Quien obtiene la licencia a los 17 años debe conducir acompañado de un adulto con licencia hasta cumplir la mayoría de edad.'),
  p('licencias', '¿Qué cubre el SOAP (Seguro Obligatorio de Accidentes Personales)?', [
    'Los daños materiales de los vehículos involucrados',
    'Las lesiones y la muerte de las personas en un siniestro de tránsito',
    'El robo del vehículo',
    'Las multas de tránsito'
  ], 1, 'El SOAP cubre a las personas (gastos médicos, invalidez y muerte), no los daños materiales.'),
  p('licencias', '¿Cuáles de estos documentos debes portar al conducir? Selecciona todas las correctas.', [
    'Licencia de conducir vigente',
    'Permiso de circulación vigente',
    'Certificado de revisión técnica vigente',
    'Factura de compra del vehículo'
  ], [0, 1, 2], 'Debes llevar licencia, permiso de circulación, revisión técnica (y emisiones), SOAP y padrón. La factura de compra no es exigible.'),
  p('licencias', '¿Qué licencia necesitas para trabajar como conductor de taxi?', ['Clase B', 'Clase C', 'Una licencia profesional clase A', 'Clase D'], 2,
    'El transporte remunerado de pasajeros exige licencia profesional (clase A). La clase B es solo para transporte particular.'),
  p('licencias', '¿En qué orden se rinden normalmente los exámenes para la licencia clase B?', [
    'Práctico, teórico y psicotécnico',
    'Psicotécnico y médico, teórico y práctico',
    'Teórico, práctico y psicotécnico',
    'Solo el teórico y el práctico'
  ], 1, 'Primero el examen psicotécnico y médico, luego el teórico y al final el práctico.'),
  p('licencias', 'No renovar la licencia de conducir dentro del plazo legal es una infracción:', [
    'Leve',
    'Menos grave',
    'Grave',
    'Gravísima'
  ], 1, 'El libro la clasifica como menos grave. La gravísima es conducir sin haber obtenido licencia.'),

  /* ---------- 2. Conductor ---------- */
  p('conductor', '¿Cuál es la forma efectiva de combatir el sueño mientras conduces?', [
    'Tomar café y seguir conduciendo',
    'Abrir la ventana y subir el volumen de la radio',
    'Detenerse en un lugar seguro y descansar o dormir',
    'Conducir más rápido para llegar antes'
  ], 2, 'Café, aire frío o música solo dan una sensación pasajera de alerta. La única solución real a la fatiga es detenerse y descansar.'),
  p('conductor', 'En un viaje largo, ¿cada cuánto tiempo se recomienda detenerse a descansar?', ['Cada 30 minutos', 'Cada 2 horas aproximadamente', 'Cada 5 horas', 'Solo al llegar a destino'], 1,
    'Se recomienda descansar al menos cada 2 horas de conducción, o antes si aparecen señales de fatiga.'),
  p('conductor', '¿Cuáles son señales de fatiga al conducir? Selecciona todas las correctas.', [
    'Bostezos frecuentes y párpados pesados',
    'No recordar los últimos kilómetros recorridos',
    'Desviarse de la pista sin darse cuenta',
    'Sentir hambre'
  ], [0, 1, 2], 'Bostezos, parpadeo, olvidar tramos recorridos y salirse de la pista son señales claras de fatiga.'),
  p('conductor', '¿Cuándo puedes usar el teléfono celular mientras conduces?', [
    'Cuando estás detenido en un semáforo en rojo',
    'Solo mediante un sistema de manos libres que no requiera manipularlo',
    'Para escribir mensajes cortos',
    'Cuando vas a menos de 30 km/h'
  ], 1, 'Está prohibido manipular el celular al conducir, incluso detenido en el tránsito. Solo se permite con manos libres. Es infracción gravísima.'),
  p('conductor', 'Si miras el celular durante 2 segundos a 50 km/h, ¿cuántos metros recorres sin mirar la vía?', ['Unos 5 metros', 'Casi 28 metros', 'Unos 100 metros', 'Menos de 2 metros'], 1,
    'A 50 km/h avanzas casi 14 metros por segundo: en 2 segundos son casi 28 metros a ciegas.', C),
  p('conductor', 'Tomaste un antialérgico que indica "puede producir somnolencia". ¿Qué debes hacer?', [
    'Conducir con normalidad, no es alcohol',
    'Evitar conducir mientras dure su efecto',
    'Tomar un café y conducir',
    'Conducir solo de día'
  ], 1, 'Algunos medicamentos reducen la atención y los reflejos. Si el prospecto advierte somnolencia, no conduzcas.'),
  p('conductor', '¿Qué es la conducción preventiva o defensiva?', [
    'Conducir siempre por la pista izquierda',
    'Anticipar los errores de otros usuarios y mantener márgenes de seguridad',
    'Tocar la bocina para advertir a los demás',
    'Conducir lo más lento posible'
  ], 1, 'Conducir a la defensiva es anticipar lo que pueden hacer los demás, mantener distancias y tener una vía de escape.'),
  p('conductor', 'Discutiste fuertemente con alguien y estás muy alterado. ¿Qué es lo más seguro?', [
    'Conducir rápido para despejarte',
    'Esperar a calmarte antes de conducir',
    'Conducir, pero sin escuchar música',
    'Conducir con las ventanas abiertas'
  ], 1, 'El enojo aumenta la agresividad y reduce la atención. Si estás alterado, espera a calmarte.'),

  /* ---------- 3. Alcohol (doble) ---------- */
  p('alcohol', '¿Desde qué concentración de alcohol en la sangre se considera que una persona conduce "bajo la influencia del alcohol"?', [
    'Más de 0,3 y menos de 0,8 gramos por litro',
    'Más de 0,8 gramos por litro',
    'Más de 1,0 gramo por litro',
    'Cualquier cantidad mayor a 0,0'
  ], 0, 'Bajo la influencia: entre 0,31 y 0,79 g/l. Desde 0,8 g/l es estado de ebriedad.', D),
  p('alcohol', '¿Desde qué concentración de alcohol en la sangre se configura el "estado de ebriedad"?', ['0,3 g/l', '0,5 g/l', '0,8 g/l o más', '1,2 g/l o más'], 2,
    'El estado de ebriedad se configura con 0,8 gramos por litro de sangre o más.', D),
  p('alcohol', '¿Qué elimina el alcohol de la sangre?', ['Una ducha fría', 'Tomar café cargado', 'Comer abundante', 'Solo el paso del tiempo'], 3,
    'El hígado elimina el alcohol lentamente; ningún truco acelera el proceso. Solo el tiempo lo elimina.', D),
  p('alcohol', '¿Cuál es un efecto del alcohol en la conducción?', [
    'Mejora los reflejos',
    'Amplía el campo visual',
    'Produce una falsa sensación de seguridad y aumenta el tiempo de reacción',
    'No tiene efecto con menos de 0,8 g/l'
  ], 2, 'El alcohol aumenta el tiempo de reacción, reduce el campo visual (visión de túnel) y genera exceso de confianza, desde dosis bajas.', D),
  p('alcohol', '¿Cómo se sanciona conducir bajo la influencia de drogas o estupefacientes?', [
    'No está sancionado si no hay accidente',
    'Igual que conducir en estado de ebriedad',
    'Solo con una multa leve',
    'Con una advertencia la primera vez'
  ], 1, 'La ley sanciona la conducción bajo el efecto de drogas o estupefacientes con las mismas penas que el estado de ebriedad.', D),
  p('alcohol', 'La "ley Emilia" endureció las penas para quien conduce en estado de ebriedad y:', [
    'Comete una infracción de estacionamiento',
    'Causa lesiones gravísimas o la muerte',
    'Conduce sin cinturón',
    'Excede la velocidad en zona urbana'
  ], 1, 'La ley Emilia establece cárcel efectiva para quien, en estado de ebriedad, causa lesiones gravísimas o la muerte.', D),
  p('alcohol', 'Vas a una fiesta y luego debes conducir. ¿Cuál es la decisión más segura?', [
    'Beber poco y esperar 30 minutos',
    'No beber alcohol',
    'Beber solo cerveza',
    'Beber y comer bastante'
  ], 1, 'Cualquier cantidad de alcohol afecta la conducción. Si vas a conducir, no bebas.', D),
  p('alcohol', 'El alcohol combinado con cansancio o con ciertos medicamentos:', [
    'Anula sus efectos',
    'Multiplica sus efectos sobre la conducción',
    'No cambia nada',
    'Mejora la concentración'
  ], 1, 'El cansancio y algunos medicamentos potencian los efectos del alcohol.', D),
  p('alcohol', 'Conducir con 0,5 g/l de alcohol en la sangre corresponde a:', [
    'Conducción normal, está bajo el límite',
    'Conducción bajo la influencia del alcohol',
    'Conducción en estado de ebriedad',
    'Una infracción leve'
  ], 1, '0,5 g/l está entre 0,3 y 0,8 g/l: es conducir bajo la influencia del alcohol, con suspensión de licencia.', D),

  /* ---------- 4. Velocidad (doble) ---------- */
  p('velocidad', '¿Cuál es la velocidad máxima en zonas urbanas, si no hay una señal que indique otra?', ['40 km/h', '50 km/h', '60 km/h', '70 km/h'], 1,
    'Desde 2018 la velocidad máxima urbana es 50 km/h, salvo que una señal fije otra.', D),
  p('velocidad', '¿Cuál es la velocidad máxima para un automóvil en zona rural, si no hay señal que indique otra?', ['80 km/h', '90 km/h', '100 km/h', '120 km/h'], 2,
    'Con una pista por sentido, los vehículos livianos pueden circular hasta 100 km/h en zona rural. Con 2 o más pistas en el mismo sentido, hasta 120 km/h.', D),
  p('velocidad', 'Si duplicas tu velocidad, ¿qué pasa con la distancia de frenado?', ['Se mantiene igual', 'Se duplica', 'Se multiplica aproximadamente por cuatro', 'Se reduce a la mitad'], 2,
    'La distancia de frenado crece con el cuadrado de la velocidad: al doble de velocidad, unas cuatro veces la distancia.', DC),
  p('velocidad', 'La distancia total de detención de un vehículo es la suma de:', [
    'La distancia de reacción y la distancia de frenado',
    'La velocidad y el peso del vehículo',
    'La distancia de frenado y el largo del vehículo',
    'El tiempo de reacción y el tiempo de frenado'
  ], 0, 'Distancia de detención = lo recorrido mientras reaccionas + lo recorrido mientras el vehículo frena.', D),
  p('velocidad', 'Una señal indica velocidad máxima 60 km/h en una avenida urbana. ¿A qué velocidad puedes circular como máximo?', ['50 km/h', '60 km/h', '70 km/h', '80 km/h'], 1,
    'La señal manda sobre el límite general de la zona: en ese tramo la máxima es 60 km/h.', D),
  p('velocidad', 'Está lloviendo intensamente en una carretera con máxima de 100 km/h. ¿Qué debes hacer?', [
    'Mantener los 100 km/h, es el límite legal',
    'Reducir la velocidad según la visibilidad y la adherencia',
    'Encender las luces altas y mantener la velocidad',
    'Circular por la pista izquierda'
  ], 1, 'El límite es un máximo. La ley exige una velocidad razonable y prudente según las condiciones.', D),
  p('velocidad', '¿Para qué sirve mantener una distancia de seguimiento con el vehículo de adelante?', [
    'Para tener tiempo de reaccionar y frenar si se detiene de golpe',
    'Para que te adelanten más fácil',
    'Para ahorrar combustible únicamente',
    'No es necesaria en ciudad'
  ], 0, 'La distancia de seguimiento te da tiempo y espacio para reaccionar y frenar sin chocar.', D),
  p('velocidad', '¿Cuándo debes aumentar la distancia de seguimiento? Selecciona todas las correctas.', [
    'Con lluvia o pavimento mojado',
    'De noche o con niebla',
    'Detrás de una motocicleta o un vehículo pesado',
    'Cuando la vía está seca y despejada de día'
  ], [0, 1, 2], 'Con lluvia, de noche, con niebla o detrás de motos y vehículos pesados, la distancia debe ser mayor.', D),
  p('velocidad', '¿Por qué en zonas urbanas se redujo la velocidad máxima?', [
    'Para ahorrar combustible',
    'Porque a menor velocidad un peatón atropellado tiene mucha más probabilidad de sobrevivir',
    'Para reducir el ruido',
    'Por el desgaste de las calles'
  ], 1, 'La probabilidad de que un peatón muera aumenta mucho con la velocidad del impacto.', D),
  p('velocidad', '¿Qué le ocurre al campo visual del conductor cuando aumenta la velocidad?', ['Se amplía', 'Se reduce', 'No cambia', 'Mejora la visión lateral'], 1,
    'A mayor velocidad, el campo visual se estrecha y percibes menos lo que ocurre a los lados.', D),

  /* ---------- 5. Cinturón, SRI y casco (doble) ---------- */
  p('seguridad', '¿Quiénes deben usar el cinturón de seguridad?', [
    'Solo el conductor',
    'El conductor y el acompañante delantero',
    'Todos los ocupantes, adelante y atrás',
    'Solo en carretera'
  ], 2, 'El cinturón es obligatorio para todos los ocupantes, en todos los asientos y en todo tipo de vía.', D),
  p('seguridad', '¿Hasta qué edad los niños deben viajar en el asiento trasero?', ['Hasta los 6 años', 'Hasta los 9 años', 'Menores de 12 años', 'Hasta los 14 años'], 2,
    'Los niños menores de 12 años deben viajar en el asiento trasero.', D),
  p('seguridad', '¿Dónde NUNCA debe instalarse una silla de bebé mirando hacia atrás?', [
    'En el asiento trasero',
    'En el asiento delantero con el airbag del acompañante activado',
    'Detrás del conductor',
    'En el asiento trasero central'
  ], 1, 'Si el airbag se despliega, golpea el respaldo de la silla y puede causar lesiones fatales al bebé.', D),
  p('seguridad', '¿Cómo debe ir correctamente ajustado el cinturón?', [
    'La banda inferior sobre el abdomen y la diagonal sobre el cuello',
    'La banda inferior sobre las caderas y la diagonal sobre el hombro y el pecho',
    'La banda diagonal bajo el brazo',
    'Suelto, para mayor comodidad'
  ], 1, 'La banda inferior va sobre los huesos de la cadera y la diagonal cruza hombro y pecho, sin tocar el cuello.', D),
  p('seguridad', 'El airbag:', [
    'Reemplaza al cinturón de seguridad',
    'Complementa al cinturón; sin cinturón puede causar lesiones',
    'Solo funciona si no usas cinturón',
    'Hace innecesario el apoyacabezas'
  ], 1, 'El airbag es un sistema complementario. Funciona correctamente junto al cinturón.', D),
  p('seguridad', 'Un niño de 7 años viaja en tu auto. ¿Cómo debe ir?', [
    'En el asiento delantero con cinturón',
    'En el asiento trasero con un sistema de retención infantil adecuado (por ejemplo, alzador)',
    'En brazos de un adulto en el asiento trasero',
    'En el asiento trasero sin cinturón'
  ], 1, 'Los menores de 12 van atrás y, hasta los 8 años inclusive (o hasta 135 cm y 33 kg), en un sistema de retención adecuado a su peso y talla.', D),
  p('seguridad', 'Un pasajero en el asiento trasero no usa cinturón. En un choque frontal:', [
    'No corre riesgo porque va atrás',
    'Puede salir proyectado y golpear a los ocupantes de adelante con gran fuerza',
    'El airbag delantero lo protege',
    'Solo se arriesga él'
  ], 1, 'Un pasajero sin cinturón se convierte en un proyectil que lesiona a los demás ocupantes.', D),
  p('seguridad', 'En motocicleta, ¿quiénes deben usar casco?', ['Solo el conductor', 'El conductor y el acompañante', 'Solo en carretera', 'Solo de noche'], 1,
    'El casco es obligatorio para el conductor y el acompañante, siempre abrochado.', D),
  p('seguridad', '¿Quién es responsable de que los pasajeros usen el cinturón?', ['Cada pasajero', 'El conductor', 'Nadie', 'El dueño del vehículo'], 1,
    'El conductor es responsable de que los ocupantes usen el cinturón y los sistemas de retención.', D),
  p('seguridad', '¿Para qué sirve el apoyacabezas bien ajustado?', [
    'Para descansar en viajes largos',
    'Para prevenir el latigazo cervical en un choque por alcance',
    'Es solo decorativo',
    'Para sujetar objetos'
  ], 1, 'Bien ajustado (alto y cerca de la cabeza), evita lesiones del cuello en choques por detrás.', D),

  /* ---------- 6. Usuarios vulnerables ---------- */
  p('vulnerables', '¿Qué distancia lateral mínima debes dejar al adelantar a un ciclista?', ['50 centímetros', '1 metro', '1,5 metros', '3 metros'], 2,
    'La ley de convivencia vial exige una distancia lateral mínima de 1,5 metros al adelantar a un ciclista.'),
  p('vulnerables', 'Te acercas a un paso de cebra sin semáforo y un peatón está empezando a cruzar. ¿Qué haces?', [
    'Tocas la bocina y pasas',
    'Te detienes y lo dejas cruzar',
    'Aceleras para pasar antes que él',
    'Pasas si no hay más autos'
  ], 1, 'En un paso peatonal sin semáforo el peatón tiene preferencia.', { senal: 'paso-cebra' }),
  p('vulnerables', 'Vas a virar a la derecha con luz verde y hay peatones cruzando la calle hacia la que viras. ¿Quién tiene preferencia?', [
    'Tú, porque tienes luz verde',
    'Los peatones que cruzan',
    'El que llegue primero',
    'Nadie, se debe tocar la bocina'
  ], 1, 'Al virar, debes ceder el paso a los peatones que cruzan la calzada hacia la que entras.'),
  p('vulnerables', 'Ves a una persona con un bastón blanco a punto de cruzar. Esto indica:', [
    'Que es una persona mayor',
    'Que es una persona ciega o con baja visión, y tiene preferencia',
    'Que es un trabajador de la vía',
    'Nada en especial'
  ], 1, 'El bastón blanco identifica a personas ciegas o con baja visión. Siempre tienen preferencia.'),
  p('vulnerables', 'Si no hay ciclovía, ¿por dónde debe circular un ciclista adulto?', ['Por la vereda', 'Por la calzada, por la pista derecha', 'Por la pista izquierda', 'Por el bandejón central'], 1,
    'Sin ciclovía, los ciclistas circulan por la calzada, por la pista derecha.'),
  p('vulnerables', 'Antes de abrir la puerta de tu auto estacionado, debes:', [
    'Abrirla rápido para no estorbar',
    'Mirar el espejo y sobre el hombro para comprobar que no viene un ciclista o vehículo',
    'Tocar la bocina',
    'Encender las balizas'
  ], 1, 'El "portazo" es una causa frecuente de lesiones a ciclistas. Mira siempre antes de abrir.'),
  p('vulnerables', 'Un bus está detenido en un paradero. ¿Qué precaución debes tener al pasar junto a él?', [
    'Ninguna',
    'Tener cuidado con peatones que pueden cruzar por delante del bus',
    'Tocar la bocina',
    'Acelerar para pasarlo pronto'
  ], 1, 'Los pasajeros que bajan suelen cruzar por delante del bus, ocultos a tu vista.'),
  p('vulnerables', '¿Por qué hay que tener especial cuidado con las motocicletas al cambiar de pista?', [
    'Porque siempre van rápido',
    'Porque por su tamaño quedan fácilmente en los puntos ciegos',
    'Porque no respetan señales',
    'No hay que tener cuidado especial'
  ], 1, 'Las motos se ocultan en los puntos ciegos. Revisa espejos y gira la cabeza antes de cambiar de pista.'),
  p('vulnerables', 'Un auto eléctrico circula a baja velocidad junto a peatones. ¿Qué riesgo especial existe?', [
    'Que contamine más',
    'Que los peatones no lo oigan acercarse',
    'Que frene peor',
    'Ninguno'
  ], 1, 'Los vehículos eléctricos son muy silenciosos a baja velocidad; los peatones pueden no advertirlos.'),
  p('vulnerables', 'Un niño corre detrás de una pelota hacia la calle. Lo correcto es:', [
    'Tocar la bocina y seguir',
    'Frenar y anticipar que el niño puede cruzar sin mirar',
    'Esquivarlo acelerando',
    'Encender las luces altas'
  ], 1, 'Los niños son impredecibles: una pelota en la calle suele ser seguida por un niño. Reduce y prepárate para detenerte.'),

  /* ---------- 7. Circulación ---------- */
  p('circulacion', 'Llegas a una intersección sin señales ni semáforo al mismo tiempo que otro vehículo que viene por tu derecha. ¿Quién tiene preferencia?', [
    'Tú, si vas más rápido',
    'El vehículo que viene por tu derecha',
    'El vehículo más grande',
    'El que toque la bocina primero'
  ], 1, 'En intersecciones sin señalización, tiene preferencia el vehículo que se acerca por la derecha.'),
  p('circulacion', '¿Quién tiene preferencia en una rotonda?', [
    'El que quiere entrar',
    'El que ya circula dentro de la rotonda',
    'El vehículo más grande',
    'El que viene por la derecha'
  ], 1, 'En las rotondas tiene preferencia el vehículo que ya circula dentro de ella.', { senal: 'rotonda-prev' }),
  p('circulacion', 'Ante una señal PARE, debes:', [
    'Reducir la velocidad y pasar si no viene nadie',
    'Detenerte completamente y ceder el paso a quienes circulan por la otra vía',
    'Tocar la bocina y continuar',
    'Detenerte solo si viene otro vehículo'
  ], 1, 'PARE exige detención total en la línea de detención y luego ceder el paso.', { senal: 'pare' }),
  p('circulacion', 'Ante una señal CEDA EL PASO, debes:', [
    'Detenerte siempre por completo',
    'Reducir la velocidad y detenerte solo si es necesario para dejar pasar a otros',
    'Tener preferencia sobre la otra vía',
    'Acelerar para incorporarte rápido'
  ], 1, 'CEDA EL PASO obliga a reducir y, si es necesario, detenerse para dejar pasar a quienes tienen preferencia.', { senal: 'ceda-el-paso' }),
  p('circulacion', '¿Por qué lado se debe adelantar?', ['Por la derecha', 'Por la izquierda', 'Por cualquier lado', 'Por la berma'], 1,
    'Se adelanta siempre por la izquierda, salvo excepciones como un vehículo que va a virar a la izquierda.'),
  p('circulacion', '¿Dónde está prohibido adelantar? Selecciona todas las correctas.', [
    'En curvas y cimas sin visibilidad',
    'En pasos peatonales y cruces ferroviarios',
    'Donde la línea central es continua',
    'En una recta con línea segmentada y buena visibilidad'
  ], [0, 1, 2], 'Está prohibido adelantar en curvas, cimas, cruces, pasos peatonales, puentes, túneles, cruces ferroviarios y con línea continua.'),
  p('circulacion', 'Otro vehículo te está adelantando. ¿Qué debes hacer?', [
    'Acelerar para no dejarte pasar',
    'Mantener o reducir tu velocidad y facilitar la maniobra',
    'Moverte hacia la izquierda',
    'Encender las luces altas'
  ], 1, 'El vehículo adelantado no debe aumentar su velocidad y debe facilitar el adelantamiento.'),
  p('circulacion', 'Escuchas la sirena y ves las balizas de una ambulancia que se acerca por detrás. ¿Qué haces?', [
    'Sigues igual, ella te esquivará',
    'Te arrimas a la derecha y te detienes si es necesario para dejarla pasar',
    'Aceleras para ir delante de ella',
    'Te detienes en medio de la pista'
  ], 1, 'Debes ceder el paso a vehículos de emergencia, arrimándote a la derecha y deteniéndote si es necesario.'),
  p('circulacion', '¿Cuál es el orden de jerarquía entre las indicaciones del tránsito?', [
    'Señales, semáforos, Carabineros, demarcaciones',
    'Carabineros, semáforos, señales verticales, demarcaciones',
    'Semáforos, Carabineros, demarcaciones, señales',
    'Demarcaciones, señales, semáforos, Carabineros'
  ], 1, 'Las indicaciones de Carabineros prevalecen sobre semáforos, éstos sobre señales verticales y éstas sobre demarcaciones.'),
  p('circulacion', 'Vas a virar a la izquierda en una calle de doble sentido. ¿Dónde debes ubicarte?', [
    'Junto a la solera derecha',
    'Junto al eje central de la calzada, señalizando con anticipación',
    'En la pista contraria',
    'Donde quieras, si señalizas'
  ], 1, 'Para virar a la izquierda en doble sentido, ubícate junto al eje central y señaliza con anticipación.'),
  p('circulacion', '¿Qué secuencia es correcta para cambiar de pista?', [
    'Maniobrar, señalizar, mirar el espejo',
    'Mirar el espejo, señalizar, revisar el punto ciego y maniobrar',
    'Señalizar y maniobrar de inmediato',
    'Tocar la bocina y cambiarse'
  ], 1, 'Espejo, señal, punto ciego y recién entonces la maniobra.'),
  p('circulacion', 'El semáforo cambia a amarillo cuando estás a punto de llegar a la intersección. Lo correcto es:', [
    'Acelerar para cruzar antes del rojo',
    'Detenerte si puedes hacerlo con seguridad',
    'Tocar la bocina',
    'Detenerte bruscamente en cualquier caso'
  ], 1, 'La luz amarilla indica que debes detenerte, salvo que estés tan cerca que no puedas hacerlo con seguridad.', { senal: 'sem-amarillo' }),
  p('circulacion', 'Un Carabinero te indica avanzar, pero el semáforo está en rojo. ¿Qué haces?', [
    'Esperas la luz verde',
    'Obedeces al Carabinero',
    'Tocas la bocina',
    'Retrocedes'
  ], 1, 'Las indicaciones de Carabineros prevalecen sobre los semáforos.'),
  p('circulacion', 'Te acercas a un cruce ferroviario. ¿Quién tiene preferencia?', ['Tú, si vas rápido', 'El tren, siempre', 'El que llegue primero', 'Depende del horario'], 1,
    'El tren siempre tiene preferencia. Detente, mira y escucha antes de cruzar.', { senal: 'cruz-san-andres' }),
  p('circulacion', 'El tránsito está detenido más allá de una intersección y no hay espacio para que tu auto salga de ella. ¿Qué haces?', [
    'Entras igual porque tienes luz verde',
    'Esperas antes de la intersección hasta que haya espacio',
    'Entras y tocas la bocina',
    'Te cambias a la pista contraria'
  ], 1, 'No debes entrar a un cruce si no puedes salir de él: bloquearías el paso transversal.'),
  p('circulacion', '¿Cuándo debes cambiar de luces altas a bajas? Selecciona todas las correctas.', [
    'Cuando te cruzas con un vehículo que viene de frente',
    'Cuando vas detrás de otro vehículo a corta distancia',
    'En zonas urbanas iluminadas',
    'Nunca, las altas siempre son más seguras'
  ], [0, 1, 2], 'Las altas encandilan a otros conductores. Cámbialas a bajas al cruzarte o seguir a otro vehículo y en zonas iluminadas.'),
  p('circulacion', '¿Para qué se puede usar la bocina?', [
    'Para saludar',
    'Para apurar al vehículo de adelante',
    'Solo para advertir un peligro y evitar un siniestro',
    'Para avisar que llegaste'
  ], 2, 'La bocina se usa solo para prevenir un siniestro.'),
  p('circulacion', 'Sales de un estacionamiento privado hacia la calle. ¿Quién tiene preferencia?', ['Tú', 'Los vehículos y peatones que circulan por la vía', 'El que llegue primero', 'Nadie'], 1,
    'Al salir de un garaje, estacionamiento o camino particular debes ceder el paso a todos los que circulan.'),
  p('circulacion', 'Hay una flecha verde encendida hacia la derecha junto a la luz roja. ¿Qué significa?', [
    'Puedes seguir derecho',
    'Puedes virar a la derecha con precaución, cediendo el paso a peatones',
    'Debes detenerte',
    'Puedes virar en cualquier dirección'
  ], 1, 'La flecha verde permite avanzar solo en la dirección indicada, cediendo el paso a peatones que cruzan.', { senal: 'sem-flecha-verde' }),
  p('circulacion', 'En una autopista de dos pistas por sentido, ¿cuál debes usar para circular normalmente?', ['La izquierda', 'La derecha; la izquierda es para adelantar', 'La berma', 'Cualquiera'], 1,
    'Se circula por la derecha; la pista izquierda se usa para adelantar.'),

  /* ---------- 8. Señales ---------- */
  p('senales', '¿Qué forma tiene exclusivamente la señal PARE?', ['Circular', 'Triangular', 'Octagonal', 'Rectangular'], 2,
    'El octágono rojo es exclusivo de la señal PARE, para reconocerla incluso por detrás o cubierta de nieve.', { senal: 'pare' }),
  p('senales', '¿Qué indican las señales preventivas (rombos amarillos)?', [
    'Prohibiciones',
    'Peligros o situaciones que requieren precaución más adelante',
    'Servicios disponibles',
    'Destinos y distancias'
  ], 1, 'Las señales preventivas advierten de un peligro adelante para que reduzcas la velocidad y tomes precauciones.', { senal: 'curva-derecha' }),
  p('senales', 'Una señal circular con borde rojo y una franja diagonal roja indica:', ['Una advertencia', 'Una prohibición', 'Un servicio', 'Una obligación'], 1,
    'La franja diagonal roja en una señal circular indica que la acción representada está prohibida.', { senal: 'no-virar-izquierda' }),
  p('senales', '¿Qué significa esta señal?', ['Prohibido adelantar', 'Doble sentido de tránsito', 'Prohibido estacionar', 'Pista para vehículos lentos'], 0,
    'Dos vehículos lado a lado con franja diagonal: prohibido adelantar.', { senal: 'no-adelantar' }),
  p('senales', '¿Qué significa esta señal?', ['Velocidad mínima 50 km/h', 'Velocidad máxima 50 km/h', 'Distancia de 50 metros', 'Zona de 50 vehículos'], 1,
    'Número dentro de un círculo con borde rojo: velocidad máxima permitida.', { senal: 'vel-max-50' }),
  p('senales', '¿Qué significa esta señal?', ['No estacionar', 'Estacionamiento permitido', 'Estación de servicio', 'Prohibido detenerse en emergencia'], 0,
    'La letra E tachada indica prohibición de estacionar.', { senal: 'no-estacionar' }),
  p('senales', 'Las señales con fondo naranjo indican:', ['Turismo', 'Obras o situaciones transitorias en la vía', 'Servicios', 'Zona escolar'], 1,
    'Las señales transitorias, de fondo naranjo, advierten obras o condiciones temporales.', { senal: 'hombres-trabajando' }),
  p('senales', '¿Qué significa esta señal?', ['Zona de juegos', 'Zona escolar: niños cruzando', 'Paradero escolar', 'Prohibido el paso de peatones'], 1,
    'Advierte una zona escolar: reduce la velocidad y presta atención a niños.', { senal: 'zona-escolar' }),
  p('senales', 'Las señales informativas de fondo azul indican:', ['Destinos', 'Servicios (hospital, combustible, teléfono)', 'Peligros', 'Atractivos turísticos'], 1,
    'Las azules informan servicios; las verdes, destinos y rutas; las café, atractivos turísticos.', { senal: 'servicio-hospital' }),
  p('senales', '¿Qué significa esta señal?', ['Rotonda adelante', 'Prohibido virar en U', 'Curva peligrosa', 'Retorno permitido'], 0,
    'Rombo amarillo con flechas en círculo: se aproxima una rotonda.', { senal: 'rotonda-prev' }),
  p('senales', 'Una línea central continua en el pavimento indica que:', [
    'Puedes adelantar con precaución',
    'No puedes cruzarla ni adelantar sobre ella',
    'Es una pista exclusiva para buses',
    'Puedes estacionar junto a ella'
  ], 1, 'La línea continua no se debe cruzar. La segmentada permite cruzar si es seguro.', { senal: 'linea-continua' }),
  p('senales', '¿Qué significa esta señal?', ['Cruce de peatones adelante', 'Calle peatonal', 'Prohibido el paso de peatones', 'Paso subterráneo'], 0,
    'Rombo amarillo con peatón: advierte un cruce de peatones más adelante.', { senal: 'peatones-prev' }),
  p('senales', '¿Qué significa esta señal?', ['Curva cerrada a la izquierda', 'Curva a la derecha', 'Desvío a la derecha', 'Camino sinuoso'], 1,
    'Rombo amarillo con flecha curvada a la derecha: curva a la derecha adelante.', { senal: 'curva-derecha' }),
  p('senales', 'Ves esta señal en una carretera. ¿Qué debes esperar más adelante?', ['Un puente', 'Un cruce ferroviario con barreras', 'Un peaje', 'Un túnel'], 1,
    'Advierte la proximidad de un cruce ferroviario con barreras.', { senal: 'ferrocarril-barreras' }),
  p('senales', '¿Qué significa esta señal?', ['Resalto o lomo de toro adelante', 'Puente angosto', 'Pendiente fuerte', 'Fin del pavimento'], 0,
    'Advierte un resalto (lomo de toro) en la calzada: reduce la velocidad.', { senal: 'resalto' }),
  p('senales', '¿Qué significa esta señal?', ['No virar en U', 'Retorno obligatorio', 'Curva cerrada', 'Desvío'], 0,
    'Flecha en U tachada: prohibido virar en U.', { senal: 'no-virar-u' }),

  /* ---------- 9. Estacionar ---------- */
  p('estacionar', '¿Dónde está prohibido estacionar? Selecciona todas las correctas.', [
    'Sobre un paso peatonal',
    'En doble fila',
    'En una ciclovía',
    'Junto a la solera derecha donde no hay prohibición'
  ], [0, 1, 2], 'No se estaciona sobre pasos peatonales, en doble fila, en ciclovías, curvas, cimas, paraderos ni frente a grifos.'),
  p('estacionar', 'Estacionas en una calle en bajada con solera. ¿Hacia dónde giras las ruedas delanteras?', ['Hacia la solera', 'Hacia el centro de la calzada', 'Rectas', 'No importa'], 0,
    'En bajada, ruedas hacia la solera: si el auto se mueve, la rueda se apoya en ella.'),
  p('estacionar', 'Estacionas en una calle en subida con solera. ¿Hacia dónde giras las ruedas delanteras?', ['Hacia la solera', 'Hacia el centro de la calzada', 'Rectas', 'No importa'], 1,
    'En subida con solera, ruedas hacia el centro: si el auto retrocede, la parte trasera de la rueda se apoya en la solera.'),
  p('estacionar', 'Tu auto queda en panne en una carretera. ¿Qué haces primero?', [
    'Bajarte de inmediato a revisar el motor',
    'Salir de la calzada si puedes, encender las balizas y ponerte el chaleco reflectante antes de bajar',
    'Dejarlo en la pista y pedir ayuda',
    'Encender las luces altas'
  ], 1, 'Sácalo de la calzada, enciende balizas, ponte el chaleco y señaliza con triángulos.'),
  p('estacionar', '¿De qué lado y en qué sentido se debe estacionar en una calle de doble sentido?', [
    'Al lado izquierdo, contra el tránsito',
    'Al lado derecho, en el sentido del tránsito y paralelo a la solera',
    'En cualquier lado',
    'En diagonal siempre'
  ], 1, 'Se estaciona al costado derecho, en el sentido del tránsito, paralelo a la solera.'),
  p('estacionar', '¿Puedes estacionar en un espacio para personas con discapacidad "solo un momento"?', [
    'Sí, si son menos de 5 minutos',
    'No, solo con la credencial correspondiente',
    'Sí, si dejas las balizas encendidas',
    'Sí, de noche'
  ], 1, 'Esos espacios son exclusivos para vehículos con la credencial de discapacidad.'),
  p('estacionar', 'Al estacionar en pendiente, además de girar las ruedas, debes:', [
    'Dejar el motor encendido',
    'Aplicar el freno de mano y dejar una marcha puesta (o P en automático)',
    'Dejar el auto en neutro',
    'Encender las balizas'
  ], 1, 'Freno de mano y marcha puesta evitan que el auto se desplace.'),

  /* ---------- 10. Condiciones adversas ---------- */
  p('adversas', 'Sientes que el auto "flota" sobre el agua (hidroplaneo). ¿Qué haces?', [
    'Frenar a fondo',
    'Soltar el acelerador suavemente y mantener el volante firme y recto',
    'Girar bruscamente el volante',
    'Acelerar para salir del agua'
  ], 1, 'En hidroplaneo no frenes ni gires bruscamente: suelta el acelerador y mantén el volante recto hasta recuperar adherencia.'),
  p('adversas', '¿Qué luces debes usar con niebla densa?', ['Luces altas', 'Luces bajas y neblineros', 'Solo luces de posición', 'Balizas en movimiento'], 1,
    'Las luces altas rebotan en la niebla y reducen la visibilidad. Usa bajas y neblineros.'),
  p('adversas', 'Un vehículo que viene de frente te encandila de noche. ¿Qué haces?', [
    'Respondes con luces altas',
    'Miras hacia el borde derecho de la calzada y reduces la velocidad',
    'Cierras los ojos un momento',
    'Aceleras para pasarlo rápido'
  ], 1, 'Desvía la mirada al borde derecho y reduce la velocidad hasta recuperar la visión.'),
  p('adversas', 'En una bajada larga de montaña, ¿cómo debes controlar la velocidad?', [
    'En neutro, frenando de vez en cuando',
    'Con una marcha baja (freno motor), apoyándote en el freno',
    'Solo con el freno de mano',
    'Apagando el motor'
  ], 1, 'El freno motor evita el recalentamiento de los frenos. Nunca bajes en neutro.'),
  p('adversas', '¿Por qué las primeras lluvias son especialmente peligrosas?', [
    'Porque hace más frío',
    'Porque el agua se mezcla con aceite y polvo acumulados y el pavimento queda muy resbaladizo',
    'Porque hay menos tránsito',
    'No son más peligrosas'
  ], 1, 'El agua levanta aceite y polvo acumulados: el pavimento queda muy resbaladizo.'),
  p('adversas', '¿Cómo debes incorporarte a una autopista?', [
    'Deteniéndote al final de la pista de acceso',
    'Usando la pista de aceleración para igualar la velocidad del flujo y luego incorporarte',
    'Entrando lentamente a la pista izquierda',
    'Tocando la bocina'
  ], 1, 'La pista de aceleración sirve para alcanzar la velocidad del flujo antes de incorporarte.'),
  p('adversas', 'En un túnel debes:', [
    'Apagar las luces si está iluminado',
    'Encender las luces, no adelantar y no detenerte',
    'Adelantar para salir rápido',
    'Tocar la bocina para avisar'
  ], 1, 'En túneles: luces encendidas, sin adelantar y sin detenerse salvo emergencia.'),
  p('adversas', 'Ocurre un sismo fuerte mientras conduces. ¿Qué haces?', [
    'Aceleras para llegar rápido a casa',
    'Reduces la velocidad y te detienes en un lugar seguro, lejos de puentes, postes y cables',
    'Te detienes bajo un paso sobre nivel',
    'Sigues conduciendo igual'
  ], 1, 'Detente en un lugar seguro, lejos de estructuras que puedan caer, y espera dentro del vehículo.'),
  p('adversas', '¿Qué está prohibido en una autopista? Selecciona todas las correctas.', [
    'Retroceder',
    'Virar en U',
    'Detenerse en la calzada salvo emergencia',
    'Adelantar por la izquierda'
  ], [0, 1, 2], 'En autopistas está prohibido retroceder, virar en U y detenerse salvo emergencia.'),

  /* ---------- 11. Vehículo ---------- */
  p('vehiculo', '¿Cuándo debes medir la presión de los neumáticos?', ['Después de un viaje largo', 'Con los neumáticos fríos', 'Con el motor encendido', 'Solo en la revisión técnica'], 1,
    'La presión se mide en frío; con los neumáticos calientes la lectura sale más alta.'),
  p('vehiculo', 'Se enciende un testigo ROJO en el tablero mientras conduces. ¿Qué haces?', [
    'Sigues hasta tu destino y lo revisas después',
    'Te detienes apenas sea seguro y revisas el problema',
    'Lo ignoras si el auto funciona',
    'Aceleras para llegar pronto a un taller'
  ], 1, 'Un testigo rojo indica una falla grave (aceite, temperatura, frenos). Detente en cuanto sea seguro.', { senal: 'tab-aceite' }),
  p('vehiculo', '¿Qué indica este testigo en el tablero?', ['Luces altas encendidas', 'Luces bajas encendidas', 'Neblineros encendidos', 'Falla de luces'], 0,
    'El testigo azul con rayos horizontales indica luces altas encendidas.', { senal: 'tab-altas' }),
  p('vehiculo', '¿Qué indica este testigo?', ['Temperatura del motor demasiado alta', 'Nivel de combustible bajo', 'Calefacción encendida', 'Aire acondicionado'], 0,
    'Termómetro sobre ondas: temperatura del refrigerante demasiado alta. Detente y deja enfriar.', { senal: 'tab-temperatura' }),
  p('vehiculo', '¿Cuál es la profundidad mínima legal de la banda de rodado de un neumático?', ['0,5 mm', '1,6 mm', '3 mm', '5 mm'], 1,
    'La profundidad mínima de la banda de rodado es 1,6 mm. Con menos, el neumático pierde agarre, sobre todo con agua.'),
  p('vehiculo', 'Al pisar el freno, el pedal se va casi hasta el fondo. Esto indica:', [
    'Que los frenos funcionan muy bien',
    'Una posible falla en el sistema de frenos que debe revisarse de inmediato',
    'Que falta aire en los neumáticos',
    'Nada importante'
  ], 1, 'Un pedal esponjoso o que se va al fondo indica un problema en el sistema de frenos.'),
  p('vehiculo', '¿Qué caracteriza a un vehículo eléctrico al conducir? Selecciona todas las correctas.', [
    'Acelera de forma inmediata',
    'Es muy silencioso a baja velocidad',
    'Desacelera más al soltar el acelerador por el freno regenerativo',
    'No necesita frenos'
  ], [0, 1, 2], 'Los eléctricos tienen aceleración instantánea, son silenciosos y su freno regenerativo desacelera al soltar el pedal.'),
  p('vehiculo', 'Tras un choque de un vehículo eléctrico, ¿qué cables NO debes tocar?', ['Los negros', 'Los naranjos de alto voltaje', 'Los del radio', 'Los de las luces'], 1,
    'Los cables de alto voltaje se identifican con color naranjo.'),
  p('vehiculo', '¿Dónde se debe cargar un vehículo eléctrico?', [
    'En cualquier enchufe usando alargadores',
    'En cargadores certificados o instalaciones eléctricas declaradas',
    'Solo en estaciones de combustible',
    'En cualquier lugar con cable'
  ], 1, 'Cargar con alargadores o instalaciones no aptas puede provocar incendios.'),
  p('vehiculo', '¿Qué indica el testigo "READY" en un vehículo eléctrico?', [
    'Que la batería está llena',
    'Que el vehículo está encendido y listo para moverse, aunque no haga ruido',
    'Que hay una falla',
    'Que está cargando'
  ], 1, 'READY indica que el vehículo está en marcha: puede moverse aunque esté en silencio.', { senal: 'tab-ready' }),

  /* ---------- 12. Siniestros ---------- */
  p('siniestros', '¿Qué significa P.A.S. ante un siniestro?', ['Parar, Avanzar, Salir', 'Proteger, Avisar, Socorrer', 'Prevenir, Atender, Sanar', 'Pedir, Ayudar, Seguir'], 1,
    'Proteger la escena, Avisar a emergencias y Socorrer a los heridos.'),
  p('siniestros', '¿A qué número llamas para pedir una ambulancia (SAMU)?', ['131', '132', '133', '134'], 0, '131 ambulancia, 132 bomberos, 133 Carabineros.'),
  p('siniestros', '¿A qué número llamas para comunicarte con Carabineros?', ['131', '132', '133', '149'], 2, '133 es el número de emergencias de Carabineros.'),
  p('siniestros', '¿A qué número llamas para pedir ayuda a Bomberos?', ['131', '132', '133', '911'], 1, '132 es el número de Bomberos.'),
  p('siniestros', 'Un motociclista accidentado está consciente y con casco. ¿Qué haces?', [
    'Le quitas el casco para que respire mejor',
    'No le quitas el casco y esperas a la ayuda especializada',
    'Lo sientas en la vereda',
    'Le das agua'
  ], 1, 'Quitar el casco puede agravar una lesión de columna. Déjalo a los equipos de emergencia.'),
  p('siniestros', '¿Cuándo es correcto mover a un herido tras un choque?', [
    'Siempre, para ponerlo cómodo',
    'Solo si hay un peligro inminente, como un incendio',
    'Nunca bajo ninguna circunstancia',
    'Cuando lo pida'
  ], 1, 'Moverlo puede agravar lesiones. Solo hazlo si hay un peligro inminente.'),
  p('siniestros', 'Tuviste un choque sin heridos, solo con daños materiales. ¿Qué debes hacer?', [
    'Dejar los vehículos donde quedaron hasta que llegue Carabineros',
    'Retirar los vehículos para no entorpecer el tránsito e intercambiar datos',
    'Irte del lugar',
    'Discutir quién tuvo la culpa en medio de la calle'
  ], 1, 'Con solo daños materiales, despeja la vía e intercambia datos. Con lesionados, no muevas los vehículos.'),
  p('siniestros', 'En un choque con lesionados, ¿cuáles son tus obligaciones como conductor? Selecciona todas las correctas.', [
    'Detenerte',
    'Prestar ayuda a los lesionados',
    'Dar cuenta a Carabineros',
    'Retirar los vehículos de inmediato'
  ], [0, 1, 2], 'Debes detenerte, ayudar y avisar a Carabineros. Con lesionados, los vehículos no se mueven hasta que llegue la policía.'),
  p('siniestros', 'Proteger la escena de un siniestro incluye:', [
    'Encender balizas, ponerse el chaleco y colocar los triángulos de emergencia',
    'Tomar fotos para redes sociales',
    'Mover a los heridos',
    'Encender un fósforo para iluminar'
  ], 0, 'Señaliza para evitar un segundo choque: balizas, chaleco y triángulos.'),

  /* ---------- 13. Sanciones ---------- */
  p('sanciones', '¿Cómo se clasifican las infracciones de tránsito?', [
    'Leves y graves',
    'Gravísimas, graves, menos graves y leves',
    'Tipo A, B y C',
    'Solo gravísimas'
  ], 1, 'Se clasifican en gravísimas, graves, menos graves y leves.'),
  p('sanciones', 'Pasar con luz roja es una infracción:', ['Leve', 'Menos grave', 'Grave', 'Gravísima'], 3,
    'No respetar la luz roja es una infracción gravísima por su altísimo riesgo.', { senal: 'sem-rojo' }),
  p('sanciones', '¿En qué unidad se expresan las multas de tránsito?', ['Pesos', 'Unidades de Fomento (UF)', 'Unidades Tributarias Mensuales (UTM)', 'Dólares'], 2,
    'Las multas se expresan en UTM.'),
  p('sanciones', '¿Dónde quedan anotadas las infracciones graves y gravísimas?', [
    'En ningún lado',
    'En el Registro Nacional de Conductores',
    'En el padrón del vehículo',
    'Solo en la municipalidad'
  ], 1, 'Quedan en el Registro Nacional de Conductores y pueden llevar a la suspensión de la licencia.'),

  /* ---------- 14. Eficiente ---------- */
  p('eficiente', '¿Cuál de estas prácticas ahorra combustible?', [
    'Acelerar y frenar bruscamente',
    'Anticipar y soltar el acelerador antes de detenerse',
    'Circular en marchas bajas a alta velocidad',
    'Llevar portaequipajes vacío en el techo'
  ], 1, 'Anticipar evita frenazos y aceleraciones que gastan combustible.'),
  p('eficiente', 'Unos neumáticos con poca presión:', ['Ahorran combustible', 'Aumentan el consumo y el desgaste, y empeoran la estabilidad', 'No cambian nada', 'Mejoran el frenado'], 1,
    'La baja presión aumenta la resistencia al rodado, el consumo y el desgaste, y reduce la estabilidad.'),
  p('eficiente', 'Para conducir de forma eficiente, conviene:', [
    'Cambiar a una marcha más alta pronto y mantener una velocidad constante',
    'Revolucionar el motor antes de cada cambio',
    'Ir siempre en segunda en ciudad',
    'Calentar el motor 15 minutos detenido'
  ], 0, 'Marchas altas a bajas revoluciones y velocidad constante reducen el consumo.'),

  /* ---------- Agregadas tras cotejar el libro de CONASET (feb. 2026) ----------
     Van al final para no cambiar los ids de las preguntas anteriores (el progreso guardado depende de ellos). */
  p('velocidad', 'En carretera, ¿qué regla recomienda CONASET para saber si vas a una distancia adecuada del vehículo de adelante?', [
    'La regla del segundo',
    'La regla de los dos segundos',
    'La regla de los tres segundos',
    'La regla de los diez metros'
  ], 2, 'Cuando el vehículo de adelante pase un punto fijo, cuenta "mil uno, mil dos, mil tres". Si llegas antes al punto, vas demasiado cerca.', D),
  p('velocidad', 'En una carretera con 2 o más pistas en un mismo sentido y sin señal que indique otra cosa, ¿cuál es la velocidad máxima para un automóvil?', ['90 km/h', '100 km/h', '110 km/h', '120 km/h'], 3,
    'En zona rural la máxima para vehículos livianos es 100 km/h con una pista por sentido y 120 km/h con 2 o más pistas en el mismo sentido.', D),
  p('velocidad', 'Exceder el límite de velocidad en más de 60 km/h tiene como consecuencia, además de la multa:', [
    'Una amonestación',
    'Suspensión de la licencia por 6 meses',
    'Suspensión de la licencia por 5 días',
    'Ninguna otra consecuencia'
  ], 1, 'Exceder en más de 20 km/h suspende la licencia de 5 a 45 días; en más de 60 km/h, 6 meses.', D),
  p('velocidad', 'A 50 km/h, ¿cuántos metros recorres aproximadamente durante el segundo que tardas en reaccionar y empezar a frenar?', ['5 metros', '15 metros', '30 metros', '50 metros'], 1,
    'En ese segundo de reacción recorres unos 15 m a 50 km/h, 20 m a 70 km/h y 25 m a 90 km/h.', DC),
  p('seguridad', '¿Hasta qué edad la ley obliga a transportar a los niños en un sistema de retención infantil (SRI)?', [
    'Hasta los 4 años',
    'Hasta los 8 años inclusive, o con estatura de hasta 135 cm y 33 kg',
    'Hasta los 12 años',
    'Solo mientras sean lactantes'
  ], 1, 'Niños de hasta 8 años inclusive (hasta un día antes de cumplir 9), o de hasta 135 cm y 33 kg, deben ir en un SRI.', D),
  p('seguridad', 'No usar un sistema de retención infantil con un niño de 6 años es una infracción:', ['Leve', 'Menos grave', 'Grave', 'Gravísima'], 3,
    'Es falta gravísima: multa de 1,5 a 3 UTM y suspensión de la licencia de 5 a 45 días.', D),
  p('alcohol', 'Una persona es sorprendida conduciendo en estado de ebriedad por segunda vez, sin causar daños. ¿Por cuánto tiempo se suspende su licencia?', ['3 meses', '2 años', '5 años', 'No se suspende'], 2,
    'En estado de ebriedad la suspensión es de 2 años la primera vez, 5 años la segunda y la licencia se cancela la tercera.', D),
  p('alcohol', 'Con una alcoholemia entre 0,5 y 0,8 g/l, ¿cuánto aumenta el riesgo de sufrir un siniestro respecto de no haber bebido?', ['No cambia', 'El doble', 'Cinco veces', 'Diez veces'], 2,
    'Entre 0,3 y 0,5 g/l el riesgo es el doble; entre 0,5 y 0,8 g/l es cinco veces mayor.', D),
  p('sanciones', 'Conducir manipulando el celular (sin manos libres) es una infracción:', ['Leve', 'Menos grave', 'Grave', 'Gravísima'], 3,
    'Manipular un teléfono u otro dispositivo que no venga de fábrica en el vehículo es infracción gravísima, con suspensión de licencia.'),
  p('sanciones', 'Conducir en contra del sentido del tránsito es una infracción:', ['Leve', 'Menos grave', 'Grave', 'Gravísima'], 2,
    'Según la clasificación de la Ley de Tránsito que recoge el libro, es una infracción grave.'),
  p('sanciones', '¿Qué hace que se suspenda la licencia por acumulación de infracciones?', [
    'Tres infracciones leves en un año',
    'Dos infracciones gravísimas o graves en un período de 12 meses',
    'Cualquier infracción menos grave',
    'Cinco infracciones en cinco años'
  ], 1, 'La licencia se suspende al acumular dos infracciones gravísimas o graves en 12 meses.'),
  p('sanciones', 'Exceder el límite de velocidad en 15 km/h es una infracción:', ['Leve', 'Menos grave', 'Grave', 'Gravísima'], 2,
    'Hasta 10 km/h es menos grave, de 11 a 20 km/h es grave y entre 20 y 60 km/h es gravísima.'),

  /* ---------- Ampliación desde el libro (ed. 2026) ---------- */
  /* Conducción eficiente */
  p('eficiente', 'Según estudios citados por el libro, ¿cuánto combustible se puede ahorrar aplicando técnicas de conducción eficiente?', ['Entre 1 y 2%', 'Entre 10 y 15%', 'Alrededor de 50%', 'Nada, solo sirve para la seguridad'], 1,
    'Estudios de la Agencia Chilena de Eficiencia Energética (AChEE) estiman un ahorro de entre 10 y 15% del consumo.'),
  p('eficiente', 'Vas a quedar detenido varios minutos por un banderero en una obra. ¿Qué conviene hacer con el motor?', [
    'Dejarlo encendido: arrancarlo de nuevo gasta más',
    'Apagarlo: en detenciones de más de un minuto es más económico',
    'Acelerarlo de vez en cuando para que no se apague',
    'Ponerlo en neutro y mantener el acelerador presionado'
  ], 1, 'En cualquier detención de más de un minuto conviene apagar el motor. Un semáforo en rojo suele durar menos, así que ahí no vale la pena.'),
  p('eficiente', 'Circulas a 70 km/h con caja manual y puedes ir en 4ª o en 5ª. ¿Qué marcha es más eficiente?', ['4ª, porque el motor va más revolucionado', '5ª, porque el motor trabaja a menos revoluciones', 'Da lo mismo', '3ª, para tener más fuerza'], 1,
    'Las marchas más altas hacen trabajar el motor a menos RPM y consumen menos combustible.'),
  p('eficiente', 'Un portaequipajes o bulto en el techo puede aumentar el consumo en carretera en:', ['Menos de 1%', 'Más de 20%', 'Exactamente 5%', 'No influye'], 1,
    'La resistencia aerodinámica de un bulto en el techo puede elevar el consumo por sobre un 20% en carretera. Retíralo si no lo necesitas.'),
  p('eficiente', 'Ves a lo lejos un semáforo en rojo. ¿Cuál es la forma más eficiente de detenerte?', [
    'Mantener la velocidad y frenar fuerte al final',
    'Poner neutro y dejar que el auto ruede',
    'Soltar el acelerador con la marcha puesta, reducir paulatinamente y frenar con anticipación',
    'Apagar el motor en movimiento'
  ], 2, 'Desacelerar con una marcha puesta corta la inyección de combustible. Frenar a último minuto gasta más y no ahorra tiempo.'),
  p('eficiente', 'Al encender el motor de un vehículo moderno, conviene:', ['Pisar el acelerador a fondo', 'No pisar el acelerador', 'Acelerar varias veces para calentarlo', 'Dejarlo funcionando 10 minutos antes de partir'], 1,
    'Pisar el acelerador al encender solo aumenta el consumo: el sistema electrónico regula la inyección.'),
  p('eficiente', '¿Cuáles de estas prácticas reducen el consumo de combustible? Selecciona todas las correctas.', [
    'Revisar la presión de los neumáticos al menos cada dos semanas',
    'Planificar la ruta y juntar varios trámites en un solo viaje',
    'Mantener una distancia prudente para no frenar y acelerar a cada rato',
    'Acelerar a fondo para llegar rápido a la velocidad deseada'
  ], [0, 1, 2], 'Neumáticos bien inflados, buena planificación y una distancia prudente ahorran combustible. Las aceleraciones a fondo lo derrochan.'),

  /* Estacionamiento y detención */
  p('estacionar', 'Si no hay otra forma de estacionamiento señalizada, ¿cómo debes estacionar junto a la cuneta?', [
    'En paralelo, a no más de 30 cm de la cuneta y a lo menos 60 cm de otros vehículos',
    'En diagonal, a 1 metro de la cuneta',
    'En paralelo, a 1 metro de la cuneta y pegado al vehículo de adelante',
    'Con dos ruedas sobre la vereda'
  ], 0, 'Se estaciona en paralelo, a no más de 30 cm de la cuneta y dejando al menos 60 cm respecto de otros vehículos estacionados.'),
  p('estacionar', '¿A qué distancia mínima de un grifo para incendios puedes estacionar?', ['1 metro', '3 metros', '5 metros', '20 metros'], 2,
    'No se debe estacionar a menos de 5 metros de un grifo.'),
  p('estacionar', '¿A qué distancia mínima de una esquina puedes estacionar?', ['3 metros', '5 metros', '10 metros', '50 metros'], 2,
    'Está prohibido estacionar a menos de 10 metros de una esquina, y también de una señal PARE, CEDA EL PASO o de advertencia de peligro.'),
  p('estacionar', '¿A qué distancia mínima de un paradero de locomoción colectiva o de un cruce ferroviario a nivel puedes estacionar?', ['5 metros', '10 metros', '20 metros', '100 metros'], 2,
    'En ambos casos la distancia mínima es de 20 metros.'),
  p('estacionar', 'Una línea amarilla continua pintada a lo largo de la solera indica que:', ['Puedes estacionar solo de noche', 'No debes estacionar ahí', 'Es un estacionamiento pagado', 'Es una zona de carga y descarga libre'], 1,
    'La línea amarilla continua junto a la solera prohíbe estacionar.'),
  p('estacionar', 'En una zona con prohibición de estacionar (sin prohibición de detenerse), ¿qué sí puedes hacer?', [
    'Estacionar hasta 15 minutos',
    'Detenerte el tiempo mínimo para tomar o dejar pasajeros',
    'Estacionar con las luces de emergencia encendidas',
    'Nada, no puedes ni siquiera detenerte'
  ], 1, 'Donde solo está prohibido estacionar puedes detenerte el tiempo mínimo para tomar o dejar pasajeros.'),
  p('estacionar', 'Te detienes en un lugar no autorizado por una avería y bajas del auto. ¿Qué debes llevar puesto?', ['Nada en especial', 'Un chaleco de alta visibilidad amarillo con bandas reflectantes', 'El cinturón de seguridad', 'Un casco'], 1,
    'Al descender por una emergencia debes usar un chaleco de alta visibilidad amarillo con bandas retrorreflectantes de al menos 50 mm.'),
  p('estacionar', '¿En qué casos se permite conducir marcha atrás? Selecciona todas las correctas.', [
    'Para estacionar',
    'Para incorporarte a la circulación',
    'Para mantener la libre circulación',
    'Para devolverte en un cruce si pasaste la línea de detención'
  ], [0, 1, 2], 'Retroceder solo es posible cuando es indispensable: para estacionar, incorporarte o mantener la libre circulación. Nunca en un cruce, salvo que Carabineros lo indique.'),
  p('estacionar', 'Estacionas de noche en una calle sin alumbrado público. ¿Qué luces dejas encendidas?', ['Ninguna', 'Las luces altas', 'Las luces de estacionamiento', 'Solo la luz interior'], 2,
    'En una vía sin alumbrado o con mala visibilidad debes mantener encendidas las luces de estacionamiento.'),

  /* La persona conductora */
  p('conductor', '¿En qué horarios es más probable que aparezca la somnolencia, aunque hayas dormido bien?', [
    'Entre las 9 y las 11 horas',
    'De madrugada (3 a 5 h) y a primera hora de la tarde (14 a 16 h)',
    'Entre las 18 y las 20 horas',
    'A cualquier hora por igual'
  ], 1, 'La madrugada, entre las 3 y las 5, y la tarde, entre las 14 y las 16, favorecen especialmente el sueño.'),
  p('conductor', '¿Qué son los microsueños?', [
    'Siestas de 20 minutos recomendadas en viajes largos',
    'Períodos de algunos segundos en que el conductor se duerme sin darse cuenta',
    'Bostezos repetidos',
    'Sueños que se tienen al conducir de noche'
  ], 1, 'Son segundos de sueño de los que el conductor no tiene conciencia, ni siquiera al despertar. Causan numerosos siniestros.'),
  p('conductor', 'Si sientes sueño al conducir, ¿cuánto tiempo de sueño suele bastar en la mayoría de los casos?', ['5 minutos', '20 a 30 minutos', '2 horas', '8 horas'], 1,
    'Detente en un lugar adecuado y duerme: 20 o 30 minutos son suficientes en la mayoría de los casos.'),
  p('conductor', 'Tomaste varias bebidas energéticas para no dormirte en un viaje largo. ¿Qué riesgo tiene?', [
    'Ninguno, eliminan el sueño por completo',
    'Cuando pasa su efecto puede aparecer un efecto rebote y el sueño llega de repente',
    'Solo afectan si se mezclan con alcohol',
    'Mejoran tus reflejos durante todo el viaje'
  ], 1, 'Café, té, mate y bebidas energéticas ayudan un rato, pero al pasar su efecto el sueño puede aparecer repentinamente.'),
  p('conductor', '¿Cuál es la principal causa de fatiga al volante?', [
    'Conducir mucho tiempo seguido sin descansar o descansando mal',
    'Escuchar música',
    'Conducir con buen tiempo',
    'Conducir un auto automático'
  ], 0, 'Conducir mucho tiempo sin descansar o descansando de forma inadecuada es la principal causa de fatiga.'),
  p('conductor', 'Según la Ley No Chat, ¿cuál de estos SÍ se considera un sistema de manos libres?', [
    'Sujetar el celular entre el hombro y la oreja',
    'Tener el celular sobre las piernas',
    'Un sistema que permite hablar manteniendo ambas manos en el volante',
    'Tener el celular en la mano solo cuando estás detenido en un taco'
  ], 2, 'Manos libres es lo que permite usar el dispositivo con ambas manos en el volante. Sostenerlo con el hombro, las piernas o la muñeca no cuenta.'),
  p('conductor', 'Quieres usar una aplicación de navegación (GPS) en tu viaje. ¿Cuándo debes programar la ruta?', [
    'Mientras conduces, si vas despacio',
    'En cada luz roja',
    'Antes de partir, con el vehículo estacionado en un lugar seguro',
    'Cuando estés en un taco detenido'
  ], 2, 'La ruta se programa antes del viaje con el auto estacionado. Durante el trayecto solo puedes recibir instrucciones por audio.'),

  /* Usuarios vulnerables */
  p('vulnerables', 'Vas por la pista izquierda y ves que en la pista derecha un vehículo se detuvo antes de un paso de cebra. ¿Qué haces?', [
    'Lo adelantas rápido para no esperar',
    'Disminuyes la velocidad y te preparas para detenerte: puede haber peatones cruzando',
    'Tocas la bocina para que avance',
    'Te cambias a la pista derecha'
  ], 1, 'Un vehículo detenido antes de un paso de cebra puede estar tapando a un peatón que ya empezó a cruzar.'),
  p('vulnerables', '¿Cuál es el principal elemento de seguridad de una persona ciclista?', ['Las luces', 'El casco', 'El timbre', 'Los guantes'], 1,
    'El casco reduce hasta tres veces la probabilidad de sufrir lesiones en la cabeza.'),
  p('vulnerables', 'Un ciclista va delante de ti y vas a virar a la derecha en el próximo cruce. ¿Qué debes hacer?', [
    'Adelantarlo antes del cruce para virar primero',
    'No adelantarlo antes ni en el cruce: espera que pase la intersección',
    'Tocar la bocina para que se corra',
    'Virar por su izquierda al mismo tiempo'
  ], 1, 'No adelantes a un ciclista antes o en un cruce, sobre todo si vas a virar a la derecha. Al virar pierdes la preferencia.'),
  p('vulnerables', 'Un ciclista extiende su brazo izquierdo horizontalmente. ¿Qué te está indicando?', ['Que va a virar a la izquierda', 'Que va a virar a la derecha', 'Que va a frenar', 'Que puedes adelantarlo'], 0,
    'Brazo izquierdo horizontal: viraje a la izquierda. Brazo izquierdo hacia arriba en ángulo recto o brazo derecho horizontal: viraje a la derecha. Brazo izquierdo hacia abajo: frena o se detiene.'),
  p('vulnerables', '¿Hasta aproximadamente qué edad los niños no tienen la vista completamente desarrollada?', ['5 años', '8 años', '15 años', '21 años'], 2,
    'La vista no se desarrolla completamente hasta los 15 años: su campo visual es limitado y ven una sola cosa a la vez.'),
  p('vulnerables', 'Te cruzas en un camino rural con una persona a caballo. ¿Qué NO debes hacer?', [
    'Reducir la velocidad',
    'Mantener una distancia lateral prudente',
    'Tocar la bocina o acelerar el motor cerca del animal',
    'Esperar a que pasen los vehículos que vienen de frente para adelantar'
  ], 2, 'Las señales acústicas o luminosas y el ruido del motor pueden asustar al animal y provocar una situación de riesgo.'),
  p('vulnerables', 'Al adelantar a un motociclista, ¿qué distancia lateral debes dejar?', [
    'La mínima posible, porque ocupa poco espacio',
    'La misma que dejarías al adelantar a un automóvil',
    '50 centímetros',
    'No se puede adelantar a una moto'
  ], 1, 'Al sobrepasar a un motociclista debes dejar la misma distancia lateral de seguridad que dejarías a un automóvil.'),

  /* Circunstancias especiales */
  p('adversas', '¿Desde y hasta cuándo es obligatorio circular con las luces encendidas?', [
    'Solo cuando está completamente oscuro',
    'Desde media hora después de la puesta de sol hasta media hora antes de su salida, y cuando la visibilidad lo exija',
    'Desde las 20:00 hasta las 07:00',
    'Solo en invierno'
  ], 1, 'Además, en vías interurbanas debes llevar siempre las luces encendidas, aunque sea de día.'),
  p('adversas', 'De noche en una carretera rural sin tráfico, ¿qué luces usas?', ['Luces de estacionamiento', 'Luces bajas', 'Luces altas, bajándolas al cruzarte o alcanzar a otro vehículo', 'Luces neblineras'], 2,
    'En caminos rurales se usan luces altas; cambia a bajas al encontrarte con otro vehículo (incluidos ciclistas) o al acercarte por detrás a uno.'),
  p('adversas', 'De noche, ¿cuándo NO es necesario bajar las luces altas?', ['Al cruzarte con un ciclista', 'Al cruzarte con peatones', 'Al alcanzar a un vehículo que va delante', 'Al cruzarte con un camión'], 1,
    'Debes bajarlas ante cualquier vehículo, también ciclistas, pero no es necesario hacerlo al cruzarte con peatones.'),
  p('adversas', '¿Puedes circular solo con las luces de estacionamiento encendidas?', ['Sí, en la ciudad', 'Sí, con niebla', 'No, en ningún caso', 'Sí, de día'], 2,
    'El libro es explícito: en ningún caso se puede circular con las luces de estacionamiento encendidas.'),
  p('adversas', 'Con la calzada mojada, ¿cuánto aumenta como mínimo tu distancia de frenado?', ['No cambia', 'Un 10%', 'Al doble', 'Diez veces'], 2,
    'Con lluvia la distancia de frenado es a lo menos el doble que en condiciones ideales. Con hielo puede llegar a ser hasta 10 veces mayor.'),
  p('adversas', 'Saliste de un tramo inundado. ¿Qué haces antes de recuperar la velocidad?', [
    'Aceleras fuerte para secar el motor',
    'Compruebas los frenos presionando el pedal suavemente y, si es necesario, los secas frenando con suavidad',
    'Apagas el motor un minuto',
    'Nada, sigues igual'
  ], 1, 'Los frenos mojados pierden eficacia: compruébalos y sécalos frenando suavemente.'),
  p('adversas', 'Con nieve en la calzada, ¿en qué ruedas se ponen como mínimo las cadenas?', ['En las ruedas delanteras siempre', 'En las ruedas motrices (de tracción)', 'En las traseras siempre', 'En la rueda de repuesto'], 1,
    'Las cadenas van, al menos, en las ruedas motrices, es decir, las de tracción.'),
  p('adversas', '¿Qué partes de un camino tienden a congelarse primero en días fríos?', ['Las rectas soleadas', 'Las zonas con sombra de árboles y los puentes', 'Las subidas', 'Los tramos asfaltados nuevos'], 1,
    'Las zonas con sombra son las primeras en congelarse y las últimas en secarse; los puentes también se congelan antes que el resto.'),
  p('adversas', 'Al entrar a la autopista por la pista de aceleración no encuentras una brecha segura. ¿Qué haces?', [
    'Te incorporas igual, los demás deben frenar',
    'Te detienes en la pista de aceleración hasta que exista una brecha',
    'Usas la berma para avanzar',
    'Tocas la bocina para que te dejen pasar'
  ], 1, 'Los vehículos que circulan por la autopista tienen prioridad. Si no hay brecha segura, detente hasta que se produzca.'),
  p('adversas', 'Tu auto falla en una autopista y alcanzas a llegar a la berma. ¿Por qué puerta deben salir tú y los pasajeros?', ['Por la izquierda', 'Por la derecha', 'Por cualquiera', 'Nadie debe salir'], 1,
    'Sal por la puerta derecha, lejos del tráfico, y espera cerca del vehículo pero alejado de la calzada y la berma.'),
  p('adversas', 'Tu vehículo queda detenido en plena calzada de una autopista y no puedes llegar a la berma. ¿Qué NO debes hacer?', [
    'Encender las luces de advertencia de peligro',
    'Colocar el triángulo en la calzada de la autopista',
    'Quedarte con el cinturón puesto si permaneces en el auto',
    'Usar el chaleco reflectante si bajas'
  ], 1, 'En la calzada de una autopista no intentes colocar triángulos ni hacer reparaciones: es demasiado riesgoso.'),
  p('adversas', 'Dentro de un túnel tu auto queda en panne y necesitas pedir ayuda. ¿Qué usas?', ['El celular', 'Un teléfono SOS', 'La bocina', 'Las luces altas'], 1,
    'Pide asistencia desde un teléfono SOS, porque el celular no indica desde dónde se llama.'),

  /* Revisión del vehículo */
  p('vehiculo', '¿Cada cuánto tiempo deben cambiarse los neumáticos como mínimo, aunque tengan poco uso?', ['Cada año', 'Cada 5 años', 'Cada 10 años', 'Solo cuando se pinchan'], 1,
    'El material envejece y pierde sus propiedades: deben cambiarse al menos cada 5 años.'),
  p('vehiculo', 'Se revienta un neumático DELANTERO mientras conduces. ¿Qué haces?', [
    'Frenas a fondo de inmediato',
    'Sostienes firmemente el volante y frenas suavemente',
    'Giras bruscamente hacia la berma',
    'Aceleras para estabilizar'
  ], 1, 'Con un delantero reventado frena suave sujetando firme el volante. Si es trasero, gira el volante hacia el lado al que se desvía la cola. En ambos casos detente lentamente al costado.'),
  p('vehiculo', 'Un neumático muestra desgaste solo en la zona central de la banda. ¿Qué indica?', ['Que se usó con menos aire del recomendado', 'Que se usó con exceso de aire', 'Que está bien alineado', 'Que es nuevo'], 1,
    'Desgaste al centro indica exceso de presión; desgaste solo en los bordes indica falta de presión.'),
  p('vehiculo', '¿Cuándo deben usarse las luces de advertencia de peligro (intermitentes)?', [
    'Para estacionar en doble fila un momento',
    'Cuando el vehículo está detenido por una falla, o para advertir de un peligro u obstrucción más adelante',
    'Con lluvia, en movimiento, siempre',
    'Para agradecer a otro conductor'
  ], 1, 'Se usan con el vehículo detenido por una avería o para avisar de un peligro más adelante, solo el tiempo necesario. Nunca como excusa para estacionar mal.'),
  p('vehiculo', 'Los espejos laterales convexos muestran los vehículos:', ['Más cerca de lo que están', 'Más lejos y más pequeños de lo que están', 'Exactamente a su distancia real', 'Invertidos'], 1,
    'La mayoría de los espejos laterales son convexos: las imágenes parecen más lejanas y pequeñas. Además siempre quedan puntos ciegos.'),

  /* Siniestros */
  p('siniestros', 'Si participas en un siniestro con lesionados y te das a la fuga sin avisar a la autoridad, ¿a qué te expones?', [
    'Solo a una multa leve',
    'A inhabilidad de por vida para conducir y cárcel efectiva de al menos un año',
    'A una amonestación verbal',
    'A nada si no tuviste la culpa'
  ], 1, 'Con culpa o sin ella debes detenerte, ayudar y avisar. La fuga es un delito que puede castigarse con inhabilidad perpetua y cárcel.'),
  p('siniestros', '¿Qué significa la X en la secuencia de primeros auxilios XABCDE?', ['Examinar la ropa', 'Control de hemorragias graves', 'Extraer al herido del vehículo', 'Llamar al 131'], 1,
    'X: hemorragias graves; A: vía aérea; B: ventilación; C: circulación; D: déficit de conciencia; E: exposición.'),
  p('siniestros', 'Un herido de un choque te pide agua. ¿Qué haces?', ['Le das agua de inmediato', 'Le das algo dulce', 'No le das nada de comer ni beber', 'Le das agua solo si está consciente'], 2,
    'Por ningún motivo le des de comer o beber a una persona lesionada. Abrígala y no la abandones.'),
  p('siniestros', 'En un choque participa un vehículo eléctrico o híbrido. ¿Qué NO debes tocar?', ['La puerta del conductor', 'Los cables de alto voltaje de color naranjo', 'El volante', 'El freno de mano'], 1,
    'La línea de alto voltaje se identifica internacionalmente con aislante naranjo y nunca se debe tocar.'),
  p('siniestros', 'Hay un siniestro con un camión que lleva rótulos de carga peligrosa. ¿Cómo te ubicas?', [
    'Lo más cerca posible para ayudar',
    'A distancia prudente y de modo que el viento no corra desde el camión hacia ti',
    'Delante del camión para dirigir el tránsito',
    'Detrás del camión, en el sentido del viento'
  ], 1, 'Mantente lejos, con el viento a tu favor, sin fumar ni encender llamas, y anota el material peligroso antes de llamar.'),

  /* Licencias y documentos */
  p('licencias', '¿Qué documentos necesita tener vigentes un vehículo para obtener el permiso de circulación?', [
    'Solo la licencia del conductor',
    'La revisión técnica vigente y el SOAP',
    'El TAG de autopistas',
    'La factura de compra'
  ], 1, 'El permiso de circulación se paga cada año en la Municipalidad y exige revisión técnica vigente y SOAP.'),
  p('licencias', '¿En qué mes se paga normalmente el permiso de circulación de un automóvil particular?', ['Enero', 'Marzo', 'Julio', 'Diciembre'], 1,
    'Para automóviles particulares y motocicletas se paga en marzo. La revisión técnica sigue un calendario según el último dígito de la patente.'),
  p('licencias', 'Carabineros retuvo tu licencia. ¿Qué puedes exhibir en su reemplazo para seguir conduciendo?', [
    'Una fotocopia de la licencia',
    'Una foto de la licencia en el celular',
    'La boleta de citación al Juzgado o un permiso provisional del tribunal',
    'Nada, no puedes conducir'
  ], 2, 'Si la licencia fue retenida puedes exhibir el permiso provisional del tribunal o la boleta de citación al Juzgado.'),
  p('licencias', 'La persona que acompaña a un conductor de 17 años debe:', [
    'Ir en el asiento trasero',
    'Ir en el asiento delantero, con licencia clase B de no menos de 5 años de antigüedad',
    'Tener cualquier licencia vigente',
    'Ser su padre o madre, sin importar si tiene licencia'
  ], 1, 'Debe ir adelante, en condiciones de reemplazarlo, y tener licencia que habilite para clase B con al menos 5 años de antigüedad.'),

  /* Señales, demarcaciones y semáforos */
  p('senales', 'Un semáforo vehicular muestra luz ROJA INTERMITENTE. ¿Qué significa?', ['Lo mismo que PARE', 'CEDA EL PASO', 'Que el semáforo está apagado y tienes preferencia', 'Prohibido seguir'], 1,
    'El rojo intermitente equivale a CEDA EL PASO: continúa cuando verifiques que no se acercan vehículos por la otra vía.', { senal: 'sem-rojo-intermitente' }),
  p('senales', 'En Chile, ¿de qué color es normalmente la línea central que separa los sentidos de tránsito?', ['Amarilla', 'Blanca', 'Roja', 'Azul'], 1,
    'La línea de eje central es blanca. Se usa amarilla solo en caminos de montaña con nieve, para que se vea sobre ella.'),
  p('senales', '¿Qué indica una línea continua reforzada con tachas reflectantes rojas?', [
    'Que puedes cruzarla con precaución',
    'Que no existen condiciones de seguridad para traspasarla',
    'Una pista exclusiva para buses',
    'El borde de una ciclovía'
  ], 1, 'Las tachas rojas acompañan líneas continuas que no se deben traspasar; las blancas acompañan líneas segmentadas.', { senal: 'tachas-rojas' }),
  p('senales', 'En un cruce con semáforo y paso peatonal, si no hay línea de detención pintada, ¿dónde te detienes?', ['Sobre el paso peatonal', 'A no menos de un metro antes del paso peatonal', 'En medio del cruce', 'Diez metros antes'], 1,
    'En cruces regulados y pasos para peatones la detención es a no menos de un metro antes de estos.'),
  p('senales', 'Señales de información con fondo AZUL se usan en:', ['Caminos rurales comunes', 'Autopistas y autovías, y para indicar servicios', 'Zonas de obras', 'Atractivos turísticos'], 1,
    'Verde: caminos y vías comunes. Azul: autopistas, autovías y servicios. Café: turismo. Naranja: obras transitorias.'),
  p('senales', 'Las señales transitorias de obras son naranjas, salvo la primera de la zona de trabajos. ¿De qué color es?', ['Roja', 'Amarilla', 'Verde', 'Blanca'], 1,
    'La primera señal, "Trabajos en la vía", es amarilla; las siguientes de la zona de obras son naranjas.', { senal: 'hombres-trabajando' }),
  p('senales', 'Ves esta señal en un cruce con el semáforo en rojo. ¿Qué puedes hacer?', [
    'Seguir derecho con precaución',
    'Virar a la derecha tras detenerte y ceder el paso a peatones y vehículos',
    'Virar a la derecha sin detenerte',
    'Nada, debes esperar la luz verde siempre'
  ], 1, 'Permite virar a la derecha con luz roja, pero primero debes detenerte y ceder el paso.', { senal: 'virar-derecha-luz-roja' }),
  p('senales', '¿Qué significa esta señal?', ['Inicio de zona de adelantamiento prohibido', 'Fin de la prohibición o restricción indicada', 'Prohibido circular a dos vehículos', 'Zona de estacionamiento'], 1,
    'Las franjas diagonales indican el término de la restricción; vuelve a regir la norma general.', { senal: 'fin-restriccion' }),
  p('senales', '¿Qué indica esta señal?', ['Que no puedes quedar detenido dentro del cruce', 'Que el cruce está cerrado', 'Un estacionamiento', 'Un paso peatonal'], 0,
    'Entra al cruce solo si hay espacio para salir; si no, espera antes de la línea de detención.', { senal: 'no-bloquear-cruce' }),
  p('senales', 'Un tren a 100 km/h, ¿qué distancia aproximada necesita para detenerse?', ['50 a 100 metros', '200 metros', '800 a 1.000 metros', '5 kilómetros'], 2,
    'Necesita entre 800 y 1.000 metros: en la práctica nunca alcanza a detenerse. El tren siempre tiene preferencia.', { senal: 'cruz-san-andres' }),
  p('senales', '¿A qué distancia de un cruce ferroviario está prohibido adelantar?', ['A menos de 20 metros', 'A menos de 50 metros', 'A menos de 200 metros', 'Se puede adelantar siempre que no venga el tren'], 2,
    'No se adelanta en el cruce ni a menos de 200 metros de él. Tampoco se estaciona a menos de 20 metros.'),

  /* ---------- Materia del libro que faltaba (feb. 2026): convivencia, glosario y detalle por tema ---------- */
  p('convivencia', '¿Por qué el libro habla de "siniestros" y no de "accidentes" de tránsito?', ['Porque son más graves', 'Porque tienen causas conocidas y en su mayoría se pueden evitar', 'Porque lo exigen las aseguradoras', 'Porque siempre hay un culpable'], 1,
    'Un accidente es casual e impredecible. Los siniestros tienen causas estudiadas y la mayoría es evitable.'),
  p('convivencia', '¿En qué porcentaje de los siniestros de tránsito está presente la falla humana?', ['Cerca del 30%', 'Cerca del 50%', 'Cerca del 70%', 'Más del 90%'], 3,
    'Las estadísticas indican que la falla humana está presente en más del 90% de los siniestros.'),
  p('convivencia', 'En Chile, ¿dónde ocurre la mayor cantidad de siniestros y dónde la mayoría de las muertes?', ['Siniestros en zona urbana; muertes en vías no urbanas', 'Ambos en zona urbana', 'Ambos en carretera', 'Siniestros en carretera; muertes en la ciudad'], 0,
    'Cerca del 80% de los siniestros ocurre en zona urbana, pero la mayoría de las personas fallece en vías interurbanas, por la mayor velocidad.'),
  p('convivencia', '¿Cuál es el principio ético del enfoque Sistema Seguro o Visión Cero?', ['Que los conductores no cometan errores', 'Que las muertes y lesiones graves en el tránsito son inaceptables', 'Que no haya congestión', 'Que solo el conductor es responsable'], 1,
    'Acepta que las personas cometen errores y busca que el sistema evite que esos errores terminen en muerte o lesiones graves.'),
  p('convivencia', 'Según el Sistema Seguro, la responsabilidad de evitar muertes en el tránsito es:', ['Solo de quien conduce', 'Solo de Carabineros', 'Compartida entre quienes diseñan, construyen, administran y usan las vías y los vehículos', 'Solo de los peatones'], 2,
    'Es una responsabilidad compartida, que incluye también a quienes atienden los siniestros.'),
  p('convivencia', '¿En qué consiste el "principio de confianza" en el tránsito?', ['En confiar en tu habilidad', 'En esperar que cada persona cumpla las normas', 'En confiar en la tecnología del auto', 'En no revisar los espejos'], 1,
    'Podemos circular porque esperamos que los demás respeten las normas. Aun así, conduce a la defensiva.'),
  p('convivencia', '¿Qué elementos forman la educación vial? Selecciona todas las correctas.', ['Valores', 'Normas', 'Señales', 'Potencia del vehículo'], [0, 1, 2],
    'Educación vial es adquirir valores, normas de comportamiento y conocer las señales, para contribuir a la seguridad vial.'),
  p('convivencia', 'El riesgo que percibe la mayoría de los conductores suele ser:', ['Mayor que el riesgo real', 'Igual al riesgo real', 'Menor que el riesgo real', 'Siempre correcto'], 2,
    'La percepción del riesgo suele estar por debajo del riesgo real, lo que lleva a conductas imprudentes.'),
  p('convivencia', '¿Cuál de estas frases describe la conducción a la defensiva?', ['Defender siempre tu preferencia', 'Planificar, desconfiar, mantener distancia y frenar a tiempo', 'Conducir lo más lento posible', 'Usar la bocina para avisar que pasas'], 1,
    'Significa conducir con precaución, mostrar desconfianza, guardar distancia y mirar primero para avanzar después.'),

  p('glosario', '¿Qué es la calzada?', ['La parte de la vía destinada a peatones', 'La parte de la vía destinada a vehículos y animales', 'La faja lateral de un camino', 'El borde de la acera'], 1,
    'La calzada es para vehículos y animales; la acera es para peatones.'),
  p('glosario', '¿Qué es la berma?', ['La faja lateral adyacente a la calzada de un camino', 'La línea central', 'El espacio para áreas verdes de la acera', 'La pista de adelantamiento'], 0,
    'Es la faja lateral, pavimentada o no, junto a la calzada de un camino. No se usa para circular.'),
  p('glosario', '¿Cuál es la diferencia entre detenerse y estacionar?', ['No hay diferencia', 'Detenerse es breve, para tomar o dejar pasajeros o por una señal; estacionar es por más tiempo que ese', 'Estacionar es siempre con el motor encendido', 'Detenerse exige bajarse del auto'], 1,
    'Si el vehículo queda parado más tiempo que el necesario para tomar o dejar pasajeros, está estacionado, aunque sigas adentro.'),
  p('glosario', 'Un cruce con el semáforo en luz intermitente, ¿es un "cruce regulado"?', ['Sí, porque tiene semáforo', 'No, la intermitencia no cuenta como semáforo funcionando normalmente', 'Solo de noche', 'Solo si es zona urbana'], 1,
    'Es regulado si el semáforo funciona normalmente, sin intermitencia, o si Carabineros dirige el tránsito.'),
  p('glosario', 'Pasas a un vehículo que va en tu mismo sentido sin cruzar el eje de la calzada. Esa maniobra se llama:', ['Adelantamiento', 'Sobrepaso', 'Viraje', 'Encuentro'], 1,
    'Sobrepasar es pasar sin traspasar el eje. Adelantar es hacerlo por el costado izquierdo del eje.'),
  p('glosario', '¿Qué velocidades máximas puede tener una zona de tránsito calmado?', ['60, 50 o 40 km/h', '50, 45 o 40 km/h', '40, 30 o 20 km/h', 'Siempre 10 km/h'], 2,
    'Son vías urbanas con máximas inferiores a la legal: 40, 30 o 20 km/h.'),
  p('glosario', '¿Para quién es la "zona de espera especial" que hay antes de algunos semáforos?', ['Para buses', 'Para ciclos y motocicletas', 'Para taxis', 'Para vehículos de emergencia'], 1,
    'Permite a ciclos y motocicletas esperar y partir delante de los demás vehículos.'),
  p('glosario', 'Una bicicleta con motor eléctrico auxiliar se considera "ciclo" si su motor es de hasta:', ['250 watts y se corta a los 25 km/h', '500 watts y se corta a los 45 km/h', '1.000 watts', 'Cualquier potencia'], 0,
    'Hasta 250 watts, con la alimentación cortada a los 25 km/h o antes si se deja de pedalear.'),
  p('glosario', '¿Quién determina y señaliza los límites de la zona urbana?', ['Carabineros', 'El Registro Civil', 'La municipalidad', 'La concesionaria'], 2,
    'Los límites de las zonas urbanas deben ser determinados y señalizados por las municipalidades.'),

  p('licencias', 'Repruebas el examen teórico. ¿Qué plazo tienes para repetirlo dentro del mismo proceso?', ['5 días corridos', '25 días hábiles', '6 meses', '1 año'], 1,
    'Puedes repetir cada examen una sola vez, en un plazo no superior a 25 días hábiles desde la primera reprobación.'),
  p('licencias', 'Te denegaron la licencia por primera vez. ¿Cuánto debes esperar para iniciar un nuevo proceso?', ['Nada', '10 días hábiles', '30 días hábiles', '1 año'], 2,
    'Tras la primera denegación se esperan 30 días hábiles. Desde la segunda, 6 meses cada vez.'),
  p('licencias', '¿De qué depende el mes en que corresponde la revisión técnica de un auto particular?', ['Del color del auto', 'Del último dígito de la patente', 'De la comuna', 'De la fecha de tu licencia'], 1,
    'Hay un calendario según el último dígito de la patente. También puede hacerse el mes anterior.'),
  p('licencias', 'Tu licencia indica que debes usar lentes. ¿Cuándo debes llevarlos puestos?', ['Solo de noche', 'Solo en carretera', 'Siempre que conduzcas', 'Solo si ves mal ese día'], 2,
    'Las restricciones de la licencia se cumplen en todo momento mientras conduces.'),

  p('conductor', '¿Qué es la percepción selectiva?', ['Elegir la mejor ruta', 'Que el cerebro atiende lo que espera ver y puede pasar por alto lo demás', 'Ver mejor de noche', 'Mirar solo los espejos'], 1,
    'El cerebro selecciona estímulos según expectativas, necesidades y estado de alerta. Lo inesperado se descubre tarde.'),
  p('conductor', 'Viene un auto de frente más rápido que tú. ¿Dónde se cruzarán realmente, comparado con lo que calcula tu cerebro?', ['Más lejos de ti', 'Más cerca de ti', 'Justo en el punto medio', 'No se puede saber'], 1,
    'El cerebro supone que ambos van a igual velocidad y calcula el punto medio. Si el otro va más rápido, el cruce ocurre más cerca de ti.'),
  p('conductor', '¿Qué grupo de edad reacciona más rápido ante situaciones complejas del tránsito?', ['18 a 25 años', '35 a 50 años', 'Más de 65 años', 'Todos por igual'], 1,
    'En situaciones reales y complejas, la experiencia pesa: el grupo más rápido es el de 35 a 50 años.'),
  p('conductor', 'Un conductor inseguro maneja de forma agresiva para parecer atrevido. Esa conducta de riesgo se llama:', ['Impulsividad', 'Represión', 'Formación de reacción', 'Empatía'], 2,
    'En la formación de reacción, la persona insegura exagera el sentimiento contrario y actúa de forma agresiva o temeraria.'),
  p('conductor', 'Algunos antihistamínicos implican un riesgo al conducir equivalente a:', ['No haber tomado nada', 'Una alcoholemia de 0,1 g/l', 'Una alcoholemia de 0,5 a 0,8 g/l', 'Una taza de café'], 2,
    'Equivale a conducir bajo la influencia del alcohol. Pregunta por antialérgicos que no produzcan sueño.'),
  p('conductor', 'Después de un infarto, ¿cuánto se aconseja esperar para volver a conducir?', ['1 semana', '3 meses', '1 año', 'No es necesario esperar'], 1,
    'El libro aconseja conducir recién 3 meses después del evento.'),
  p('conductor', '¿Cuál es la distancia de visibilidad cuando quedas cegado por los focos de otro vehículo?', ['0 metros', '15 metros', '50 metros', '70 metros'], 0,
    'Durante una ceguera temporal no ves nada. Reduce la velocidad o detente si es necesario.'),

  p('alcohol', '¿Cuánto tarda el alcohol en detectarse en la sangre y cuándo llega, en promedio, a su máximo?', ['1 hora y 5 horas', '5 minutos y 1 hora', '30 minutos y 8 horas', 'Es inmediato y dura 10 minutos'], 1,
    'Se detecta a los 5 minutos y alcanza su nivel máximo, en promedio, a la hora de haber bebido.', D),
  p('alcohol', '¿A qué ritmo aproximado elimina el alcohol una persona sana de 70 kg?', ['0,10 a 0,15 g/l por hora', '0,5 g/l por hora', '0,8 g/l por hora', '1 g/l por hora'], 0,
    'Ese ritmo es constante y nada lo acelera. Por eso dormir pocas horas no garantiza estar sin alcohol.', D),
  p('alcohol', '¿Qué factores aumentan la alcoholemia con la misma cantidad de alcohol? Selecciona todas las correctas.', ['Menor peso corporal', 'Beber en poco tiempo', 'Mezclarlo con bebidas con gas', 'Haber comido'], [0, 1, 2],
    'La comida reduce el paso del alcohol a la sangre; los otros tres factores elevan la alcoholemia.', D),
  p('alcohol', 'Conduces en estado de ebriedad y causas la muerte de una persona. ¿Qué pasa con tu licencia?', ['Se suspende 3 meses', 'Se suspende 2 años', 'Se suspende 5 años', 'Inhabilidad de por vida para conducir'], 3,
    'Con lesiones gravísimas o muerte, la inhabilidad es de por vida desde la primera vez, además de la cárcel.', D),
  p('alcohol', '¿Cuál es un efecto propio de la marihuana al conducir?', ['Aumenta el tiempo de reacción y da somnolencia', 'Mejora la concentración', 'Mejora el cálculo de distancias', 'No tiene efectos'], 0,
    'Altera la percepción de tiempo, espacio y velocidad, aumenta el tiempo de reacción y produce fuerte somnolencia.', D),

  p('velocidad', '¿Cuál es la velocidad máxima fuera de un colegio en horas de entrada y salida de clases?', ['20 km/h', '30 km/h', '40 km/h', '50 km/h'], 1,
    'Debes reducir a no más de 30 km/h.', D),
  p('velocidad', 'Según el método del libro, ¿cuál es la distancia de reacción aproximada a 90 km/h?', ['9 metros', '18 metros', '27 metros', '90 metros'], 2,
    'Se multiplica por 3 la primera cifra de la velocidad: 9 × 3 = 27 metros.', DC),
  p('velocidad', 'Si triplicas la velocidad, la distancia de frenado aumenta:', ['3 veces', '6 veces', '9 veces', '12 veces'], 2,
    'Crece con el cuadrado de la velocidad: 3 × 3 = 9 veces.', DC),
  p('velocidad', '¿Cómo debes tomar una curva?', ['Frenar dentro de la curva', 'Reducir antes de entrar y acelerar suavemente a la salida', 'Acelerar al entrar', 'Pasar en neutro'], 1,
    'Reduce con tiempo antes de la curva y acelera suavemente al salir.', D),
  p('velocidad', '¿Qué probabilidad de sobrevivir tiene un peatón atropellado a 30 km/h o menos?', ['10%', '30%', '50%', '90%'], 3,
    'Es cercana al 90%. A 45 km/h o más baja a menos del 50%.', D),

  p('seguridad', '¿Cuál de estos es un elemento de seguridad ACTIVA?', ['Cinturón de seguridad', 'Airbag', 'Frenos', 'Apoyacabezas'], 2,
    'La seguridad activa ayuda a evitar el siniestro (frenos, neumáticos, luces). La pasiva reduce sus consecuencias.', D),
  p('seguridad', '¿Qué es el "efecto submarino"?', ['Perder adherencia con agua', 'Deslizarse por debajo de la banda abdominal del cinturón', 'Que el auto se hunda al frenar', 'Un tipo de airbag'], 1,
    'Se evita con el asiento poco reclinado, el cinturón ceñido y sin cojines, toallas ni ropa voluminosa.', D),
  p('seguridad', '¿Cuál es la separación máxima recomendada entre la cabeza y el apoyacabezas?', ['4 cm', '10 cm', '15 cm', '20 cm'], 0,
    'Debe ser la mínima posible y nunca superior a 4 cm.', D),
  p('seguridad', '¿Hasta qué edad, como mínimo, se recomienda que un niño viaje en su silla mirando hacia atrás?', ['6 meses', '2 años', '4 años', '8 años'], 1,
    'A contramarcha el mayor tiempo posible, como mínimo hasta los 2 años.', D),
  p('seguridad', 'Una persona embarazada viaja en auto. ¿Cómo debe usar el cinturón?', ['No debe usarlo', 'Solo la banda del pecho', 'Con la banda inferior sobre las caderas, por debajo del abdomen', 'Con la banda inferior sobre el abdomen'], 2,
    'También debe usarlo, con la banda inferior sobre los huesos de la cadera y siempre bajo el abdomen.', D),

  p('vulnerables', 'Una persona mayor cruza una calle de 16 metros. Comparada con una persona joven, puede necesitar:', ['El mismo tiempo', 'Unos 4 segundos más', 'Unos 30 segundos más', 'Menos tiempo'], 1,
    'Dale tiempo y no la presiones: también podría detenerse o devolverse.'),
  p('vulnerables', '¿Entre qué edades comienzan los niños a actuar con seguridad en el tránsito?', ['3 y 5 años', '6 y 8 años', '9 y 12 años', '15 y 18 años'], 2,
    'Entre los 9 y 12 años. Antes actúan por impulso y les cuesta juzgar distancia y velocidad.'),

  p('circulacion', 'Un carabinero dirige el tránsito y lo ves de FRENTE o de ESPALDA. ¿Qué haces?', ['Avanzas', 'Te detienes', 'Viras a la derecha', 'Aceleras'], 1,
    'De frente o de espalda indica detención. De costado, autoriza a avanzar.'),
  p('circulacion', 'Un carabinero que dirige el tránsito levanta el brazo. ¿Qué significa?', ['Advertencia: quienes tienen vía libre deben detenerse y los detenidos se preparan', 'Todos pueden avanzar', 'Solo pasan los buses', 'Debes virar'], 0,
    'Es una señal de advertencia previa al cambio de dirección del tránsito.'),
  p('circulacion', '¿Con cuántos metros de anticipación, como mínimo, debes señalizar un viraje?', ['5 metros', '10 metros', '30 metros', '100 metros'], 2,
    'Al menos 30 metros. En una carretera a 100 km/h, unos 300 a 400 metros.'),
  p('circulacion', 'Tienes luz verde, pero hay tránsito más allá del cruce. ¿Cuánto espacio libre necesitas en tu pista para avanzar?', ['2 metros', '5 metros', 'Al menos 10 metros', 'No importa, tienes luz verde'], 2,
    'No avances si pasado el cruce no tienes a lo menos 10 metros expeditos en tu pista.'),
  p('circulacion', 'Esperas para virar a la izquierda. ¿Por qué debes mantener las ruedas derechas?', ['Para gastar menos neumático', 'Porque si te chocan por atrás no te lanzan a la pista contraria', 'Para virar más rápido', 'Para que se vea el intermitente'], 1,
    'Con las ruedas giradas, un choque por atrás te empujaría hacia los vehículos que vienen de frente.'),
  p('circulacion', '¿A menos de qué distancia de una curva, cima, puente o túnel está prohibido virar en U?', ['20 metros', '50 metros', '100 metros', '200 metros'], 3,
    'A menos de 200 metros. Tampoco en intersecciones ni pasos peatonales.'),
  p('circulacion', 'Un vehículo viene de frente por TU lado de la calzada. ¿Qué haces?', ['Te pasas al lado izquierdo', 'Frenas con fuerza, avisas con luces y bocina y te mueves a la derecha', 'Aceleras', 'Te detienes en el centro'], 1,
    'Nunca te pases a la izquierda: el otro conductor puede darse cuenta y volver a su lado.'),
  p('circulacion', '¿En qué casos puedes pasar a otro vehículo por la derecha? Selecciona todas las correctas.', ['Cuando está virando o por virar a la izquierda', 'En vía urbana con 3 o más pistas en el mismo sentido', 'Por la berma si hay taco', 'Cuando va muy lento en un camino de una pista por sentido'], [0, 1],
    'Son las dos únicas excepciones. Por la berma está siempre prohibido.'),
  p('circulacion', 'Tu auto queda en panne sobre una línea férrea. ¿Qué haces primero?', ['Revisar el motor', 'Hacer salir a todas las personas del vehículo', 'Llamar a una grúa desde adentro', 'Poner los triángulos'], 1,
    'Primero las personas. Mueve el auto solo si hay tiempo antes de que se acerque un tren.'),
  p('circulacion', '¿Dónde NO debes usar nunca la bocina?', ['En un túnel, ni a su entrada o salida', 'En carretera', 'De día', 'En una emergencia'], 0,
    'Solo se usa para prevenir un siniestro, y nunca en túneles ni cerca de ciclistas o animales.'),

  p('estacionar', '¿A qué distancia mínima de una señal PARE o CEDA EL PASO puedes estacionar?', ['3 metros', '5 metros', '10 metros', '20 metros'], 2,
    'A 10 metros, igual que de una esquina y de la entrada de bomberos, postas y hospitales.'),
  p('estacionar', '¿Puedes retroceder en un cruce si pasaste la línea de detención?', ['Sí, siempre', 'Sí, con luces de emergencia', 'No, salvo que lo indique expresamente Carabineros', 'Sí, si no viene nadie'], 2,
    'No se retrocede en un cruce, aunque hayas traspasado la línea de detención.'),

  p('adversas', 'Tu remolque empieza a zigzaguear. ¿Qué haces?', ['Frenas a fondo', 'Aceleras', 'Sueltas el acelerador lentamente', 'Giras el volante con fuerza'], 2,
    'Suelta el acelerador lentamente hasta recuperar la estabilidad.'),
  p('adversas', '¿Desde qué capacidad de carga debe tener frenos un remolque?', ['Sobre 250 kg', 'Sobre 750 kg', 'Sobre 2.000 kg', 'Nunca'], 1,
    'Sobre 750 kg debe tener frenos, incluido uno de emergencia que actúe si se rompe el enganche.'),
  p('adversas', 'Hay viento lateral fuerte en un camino de montaña. ¿Qué haces?', ['Aceleras para pasar rápido', 'Reduces la velocidad, sujetas firme el volante y corriges contra el viento', 'Sueltas el volante', 'Circulas por el centro de la calzada'], 1,
    'A mayor viento, menor velocidad. Deja además más espacio a motos y bicicletas.'),
  p('adversas', 'Tu auto se incendia dentro de un túnel y no puedes sacarlo. ¿Qué haces?', ['Te quedas adentro con las ventanas cerradas', 'Te orillas a la derecha, apagas el motor, abandonas el auto y usas un extintor', 'Das la vuelta en U', 'Sigues hasta que se apague'], 1,
    'Si el fuego no se apaga, pide ayuda desde un teléfono de emergencia.'),
  p('adversas', 'De noche, con luces BAJAS, ¿a qué distancia ves a un peatón con ropa oscura?', ['25 metros', '60 metros', '125 metros', '300 metros'], 0,
    'A solo 25 metros. Con ropa clara, 60; con reflectante, 125.'),

  p('vehiculo', 'Se enciende el testigo de presión de aceite. ¿Qué haces?', ['Sigues hasta el próximo taller', 'Detienes el motor de inmediato y no lo enciendes hasta repararlo', 'Agregas agua', 'Esperas a que se apague'], 1,
    'El motor no se está lubricando bien y puede sufrir averías graves.'),
  p('vehiculo', 'El intermitente destella más rápido de lo normal. ¿Qué es lo más probable?', ['Una ampolleta quemada', 'Falta aceite', 'Batería nueva', 'Frenos gastados'], 0,
    'Ese destello rápido suele avisar que una ampolleta se quemó.'),
  p('vehiculo', '¿Cuáles son los primeros síntomas de intoxicación con monóxido de carbono?', ['Tos y fiebre', 'Dolor de cabeza y vómitos', 'Olor fuerte y picazón', 'Dolor de espalda'], 1,
    'Es un gas sin olor ni color. Sal del vehículo y respira aire fresco.'),
  p('vehiculo', 'Tu auto tiene ABS y debes frenar de emergencia. ¿Cómo usas el pedal?', ['Lo bombeas', 'Lo pisas a fondo y mantienes la presión', 'Lo pisas suavemente', 'Usas solo el freno de mano'], 1,
    'El ABS evita que las ruedas se bloqueen. Es normal que el pedal tiemble un poco.'),
  p('vehiculo', 'El pedal de freno se va al fondo sin resistencia. ¿Qué intentas primero?', ['Apagar el motor', 'Presionar y soltar el pedal varias veces', 'Tirar de golpe el freno de mano', 'Saltar del auto'], 1,
    'Si hay aire en el sistema, bombear puede recuperar los frenos. Luego baja las marchas y usa el freno de mano con suavidad.'),
  p('vehiculo', 'Estás sin frenos en una bajada. ¿Por qué NO debes apagar el motor?', ['Porque gastas la batería', 'Porque podrías perder la dirección asistida', 'Porque se apagan las luces', 'Porque se daña el motor de partida'], 1,
    'Sin dirección asistida perderías el control. Además, el motor engranado ayuda a frenar.'),
  p('vehiculo', 'El escape de tu auto emite humo AZUL. ¿Qué indica?', ['Consumo anormal de aceite', 'Fuga de refrigerante', 'Filtro de aire sucio', 'Que está frío'], 0,
    'Azul: aceite. Negro: mala combustión. Blanco con motor caliente: refrigerante.'),
  p('vehiculo', 'El nivel del líquido de frenos bajó. ¿Qué significa?', ['Es normal, se consume', 'Hay algún defecto mecánico', 'Hace frío', 'Falta combustible'], 1,
    'El líquido de frenos no se consume: si baja, hay una falla que se debe revisar.'),
  p('vehiculo', 'Se revienta un neumático TRASERO. ¿Qué haces con el volante?', ['Lo giras hacia el lado al que se desvía la cola', 'Lo giras hacia el lado contrario', 'Lo sueltas', 'Lo giras por completo'], 0,
    'Gira hacia el lado en que se desvía la cola y detente lentamente al costado de la vía.'),

  p('siniestros', 'En la secuencia XABCDE, ¿qué maniobra se usa para abrir la vía aérea de una persona que no responde?', ['Frente-mentón', 'Sentarla', 'Darle agua', 'Girar la cabeza con fuerza'], 0,
    'Una mano en la frente y la otra elevando el mentón.'),
  p('siniestros', 'Participas en un choque con lesionados, pero la culpa fue del otro conductor. ¿Debes detenerte y ayudar?', ['No, solo el culpable', 'Sí, con culpa o sin ella', 'Solo si te lo piden', 'Solo si hay fallecidos'], 1,
    'La obligación de detenerse, ayudar y dar cuenta es para toda persona que participe, con culpa o sin ella.'),

  p('sanciones', 'Conducir con una licencia que pertenece a otra persona es:', ['Una infracción leve', 'Una infracción menos grave', 'Un delito que puede sancionarse con cárcel', 'Está permitido entre familiares'], 2,
    'Es delito, igual que usar una licencia o una patente falsa.'),
  p('sanciones', 'Conducir con los frenos en condiciones deficientes es una infracción:', ['Leve', 'Menos grave', 'Grave', 'No es infracción'], 2,
    'Es grave conducir con la dirección o los frenos deficientes, o con neumáticos en mal estado.'),

  p('eficiente', '¿Cuánto aumenta aproximadamente el consumo si los neumáticos tienen 5 PSI menos de lo óptimo?', ['No cambia', '3%', '25%', '50%'], 1,
    'Cerca de 3%. Revisa la presión al menos cada dos semanas.'),
  p('eficiente', '¿Cuál de estos contaminantes contribuye al efecto invernadero?', ['Dióxido de carbono', 'Plomo', 'Vapor de aceite', 'Polvo'], 0,
    'El dióxido de carbono retiene calor en la atmósfera. El plomo daña el sistema nervioso central.'),

  p('senales', 'Sobre una pista ves una señal luminosa con una X roja. ¿Qué indica?', ['Pista cerrada al tránsito', 'Cruce ferroviario', 'Fin de autopista', 'Pista solo para buses'], 0,
    'La X indica que la pista está cerrada; la flecha, que está abierta.'),
  p('senales', '¿Qué anuncian las líneas en zigzag al borde de la calzada?', ['Una curva', 'Un paso de cebra', 'Un lomo de toro', 'Una ciclovía'], 1,
    'Muchas veces preceden a un paso de cebra: prepárate para detenerte.'),

  /* ---------- Preguntas de cálculo (repaso en /calculo) ---------- */
  p('velocidad', 'Vas a 36 km/h. ¿Cuántos metros avanzas en un segundo?', ['3,6 metros', '10 metros', '18 metros', '36 metros'], 1,
    'Para pasar de km/h a metros por segundo se divide por 3,6: 36 ÷ 3,6 = 10 metros por segundo.', DC),
  p('velocidad', 'Vas a 72 km/h. ¿Cuántos metros avanzas en un segundo?', ['7 metros', '12 metros', '20 metros', '72 metros'], 2,
    '72 ÷ 3,6 = 20 metros por segundo.', DC),
  p('velocidad', '¿A cuántos metros por segundo equivalen 108 km/h?', ['10,8', '18', '30', '54'], 2,
    '108 ÷ 3,6 = 30 metros por segundo. Divide siempre por 3,6 para pasar de km/h a m/s.', DC),
  p('velocidad', 'Con la regla del libro (primera cifra de la velocidad por 3), ¿cuál es la distancia de reacción aproximada a 60 km/h?', ['6 metros', '18 metros', '36 metros', '60 metros'], 1,
    'La primera cifra de 60 es 6: 6 × 3 = 18 metros.', DC),
  p('velocidad', 'Con la regla del libro, ¿cuál es la distancia de reacción aproximada a 80 km/h?', ['8 metros', '16 metros', '24 metros', '64 metros'], 2,
    'La primera cifra de 80 es 8: 8 × 3 = 24 metros. Aún no has empezado a frenar.', DC),
  p('velocidad', 'Con la regla del libro, ¿cuál es la distancia de reacción aproximada a 120 km/h?', ['3 metros', '12 metros', '36 metros', '120 metros'], 2,
    'Desde 100 km/h se usan las dos primeras cifras: 12 × 3 = 36 metros.', DC),
  p('velocidad', 'Vas a 72 km/h (20 metros por segundo) y, por cansancio, tardas 2 segundos en reaccionar en vez de 1. ¿Cuántos metros recorres antes de empezar a frenar?', ['20 metros', '30 metros', '40 metros', '72 metros'], 2,
    '20 metros por segundo × 2 segundos = 40 metros. Tardar el doble en reaccionar duplica la distancia de reacción.', DC),
  p('velocidad', 'A cierta velocidad, tu distancia de reacción es de 15 metros y la de frenado, de 12 metros. ¿Cuál es la distancia de detención?', ['3 metros', '12 metros', '27 metros', '180 metros'], 2,
    'Detención = reacción + frenado: 15 + 12 = 27 metros.', DC),
  p('velocidad', 'A 100 km/h necesitas unos 80 metros para detenerte, y unos 30 de ellos los recorres mientras reaccionas. ¿Cuántos metros corresponden al frenado?', ['30 metros', '50 metros', '80 metros', '110 metros'], 1,
    'Frenado = detención − reacción: 80 − 30 = 50 metros.', DC),
  p('velocidad', 'A 40 km/h tu auto necesita 8 metros de frenado. En las mismas condiciones, ¿cuántos necesita a 80 km/h?', ['16 metros', '24 metros', '32 metros', '64 metros'], 2,
    'La velocidad se duplicó (80 ÷ 40 = 2) y el frenado crece con el cuadrado: 2 × 2 = 4 veces. 8 × 4 = 32 metros.', DC),
  p('velocidad', 'A 30 km/h tu auto necesita 5 metros de frenado. En las mismas condiciones, ¿cuántos necesita a 90 km/h?', ['15 metros', '30 metros', '45 metros', '90 metros'], 2,
    'La velocidad se triplicó (90 ÷ 30 = 3): 3 × 3 = 9 veces. 5 × 9 = 45 metros.', DC),
  p('velocidad', 'A 100 km/h la distancia de frenado es de 48 metros. Si bajas a 50 km/h, en las mismas condiciones, ¿cuánto será?', ['12 metros', '24 metros', '36 metros', '48 metros'], 0,
    'A la mitad de velocidad, la distancia de frenado es la cuarta parte: 48 ÷ 4 = 12 metros.', DC),
  p('velocidad', 'Pasas de 50 a 100 km/h en las mismas condiciones. ¿Qué ocurre con tus distancias?', ['La de reacción se duplica y la de frenado se multiplica por 4', 'Las dos se duplican', 'Las dos se multiplican por 4', 'La de reacción no cambia y la de frenado se duplica'], 0,
    'La reacción crece igual que la velocidad (×2). El frenado crece con el cuadrado (2 × 2 = ×4).', DC),
  p('velocidad', 'Un auto choca a 90 km/h y otro igual a 30 km/h. ¿Cuántas veces mayor es la energía del primero?', ['3 veces', '6 veces', '9 veces', '30 veces'], 2,
    'La energía también crece con el cuadrado de la velocidad. 90 es el triple de 30: 3 × 3 = 9 veces.', DC),
  p('velocidad', 'Vas a 72 km/h. Reaccionas en 20 metros y frenas en 28. Aparece un obstáculo a 40 metros. ¿Alcanzas a detenerte?', ['Sí, te sobran 12 metros', 'Sí, justo en el límite', 'No, te faltan 8 metros', 'No, te faltan 48 metros'], 2,
    'Detención: 20 + 28 = 48 metros. El obstáculo está a 40: 48 − 40 = 8 metros que te faltan.', DC),
  p('velocidad', 'Usas la regla de los tres segundos a 72 km/h (20 metros por segundo). ¿Qué distancia dejas con el vehículo de adelante?', ['20 metros', '23 metros', '60 metros', '216 metros'], 2,
    '20 metros por segundo × 3 segundos = 60 metros.', DC),
  p('velocidad', 'Usas la regla de los tres segundos a 90 km/h (25 metros por segundo). ¿Qué distancia dejas con el vehículo de adelante?', ['25 metros', '30 metros', '75 metros', '90 metros'], 2,
    '25 metros por segundo × 3 segundos = 75 metros.', DC),
  p('velocidad', '¿Cuánto tiempo ganas en un tramo de 10 km si vas a 120 km/h en vez de 100 km/h?', ['1 minuto', '5 minutos', '10 minutos', '20 minutos'], 0,
    'A 100 km/h tardas 6 minutos y a 120 km/h, 5 minutos. Ganas solo 1 minuto a cambio de mucho más riesgo.', DC),
  p('velocidad', '¿Cuánto tiempo ganas en un tramo de 10 km si vas a 80 km/h en vez de 60 km/h?', ['30 segundos', '2 minutos y medio', '7 minutos y medio', '20 minutos'], 1,
    'A 60 km/h tardas 10 minutos. A 80 km/h tardas 7 minutos y medio. La diferencia es de 2 minutos y medio.', DC),
  p('velocidad', 'Debes recorrer 45 km a una velocidad constante de 90 km/h. ¿Cuánto tardas?', ['20 minutos', '30 minutos', '45 minutos', '2 horas'], 1,
    'Tiempo = distancia ÷ velocidad: 45 ÷ 90 = 0,5 horas, es decir, 30 minutos.', DC),
  p('velocidad', 'Recorriste 90 km en 1 hora y 30 minutos. ¿Cuál fue tu velocidad promedio?', ['45 km/h', '60 km/h', '90 km/h', '135 km/h'], 1,
    'Velocidad = distancia ÷ tiempo: 90 ÷ 1,5 horas = 60 km/h.', DC),
  p('velocidad', 'En zona urbana, con límite de 50 km/h, te controlan a 75 km/h. ¿En cuánto excedes el límite y qué arriesgas?', ['En 15 km/h: solo una advertencia', 'En 25 km/h: suspensión de la licencia de 5 a 45 días', 'En 25 km/h: ninguna suspensión', 'En 75 km/h: suspensión por 6 meses'], 1,
    '75 − 50 = 25 km/h. Como supera los 20 km/h de exceso, arriesgas la suspensión de la licencia de 5 a 45 días.', DC),
  p('circulacion', 'Vas a 100 km/h y un vehículo viene de frente a 80 km/h. ¿A qué velocidad se acercan entre sí?', ['20 km/h', '90 km/h', '100 km/h', '180 km/h'], 3,
    'En sentidos contrarios las velocidades se suman: 100 + 80 = 180 km/h. Por eso el espacio para adelantar se acaba tan rápido.', C),
  p('circulacion', 'Dos vehículos van uno hacia el otro, ambos a 90 km/h (25 metros por segundo), separados por 500 metros. ¿En cuánto tiempo se encuentran?', ['5 segundos', '10 segundos', '20 segundos', '50 segundos'], 1,
    'Se acercan a 25 + 25 = 50 metros por segundo: 500 ÷ 50 = 10 segundos.', C),
  p('circulacion', 'Un tren a 72 km/h (20 metros por segundo) está a 300 metros del cruce. ¿En cuánto tiempo llega?', ['4 segundos', '15 segundos', '30 segundos', '60 segundos'], 1,
    'Tiempo = distancia ÷ velocidad: 300 ÷ 20 = 15 segundos. Nunca intentes ganarle al tren.', C),
  p('conductor', 'Vas a 90 km/h (25 metros por segundo) y miras el celular durante 4 segundos. ¿Cuántos metros recorres sin ver la vía?', ['25 metros', '50 metros', '100 metros', '360 metros'], 2,
    '25 metros por segundo × 4 segundos = 100 metros a ciegas.', C),
  p('adversas', 'En seco frenas en 20 metros. Con la calzada mojada, ¿cuánto necesitarás como mínimo a la misma velocidad?', ['20 metros', '25 metros', '40 metros', '200 metros'], 2,
    'Con la calzada mojada la distancia de frenado es a lo menos el doble: 20 × 2 = 40 metros.', C),
  p('adversas', 'A cierta velocidad reaccionas en 15 metros y frenas en 10 sobre calzada seca. Si está mojada y el frenado se duplica, ¿cuál es tu distancia de detención?', ['25 metros', '30 metros', '35 metros', '50 metros'], 2,
    'El agua alarga el frenado, no tu reacción: 15 + (10 × 2) = 35 metros.', C),
  p('adversas', 'En seco frenas en 12 metros. Si hay hielo, ¿a cuánto puede llegar tu distancia de frenado?', ['12 metros', '24 metros', '60 metros', '120 metros'], 3,
    'Con hielo puede ser hasta 10 veces mayor: 12 × 10 = 120 metros.', C),
  p('alcohol', 'Una persona tiene 0,60 g/l de alcohol en la sangre. Si elimina 0,10 g/l por hora, ¿cuánto tarda en llegar a cero?', ['1 hora', '3 horas', '6 horas', '12 horas'], 2,
    '0,60 ÷ 0,10 = 6 horas. Es un promedio: cada cuerpo es distinto, así que no sirve para decidir si puedes conducir.', DC),
  p('alcohol', 'A las 2:00 una persona tiene 1,0 g/l de alcohol en la sangre y elimina 0,10 g/l por hora. ¿En qué situación está a las 8:00?', ['Ya no tiene alcohol', 'Con 0,40 g/l: bajo la influencia del alcohol', 'Con 0,60 g/l: en estado de ebriedad', 'Con 0,10 g/l: puede conducir'], 1,
    'Pasaron 6 horas: 6 × 0,10 = 0,60. Le quedan 1,0 − 0,60 = 0,40 g/l, dentro del rango de conducción bajo la influencia del alcohol.', DC)
];

export const preguntasPorCapitulo = (cap: string) => PREGUNTAS.filter((q) => q.cap === cap);
export const PREGUNTAS_CALCULO = PREGUNTAS.filter((q) => q.calculo);
export const preguntaPorId = (id: string) => PREGUNTAS.find((q) => q.id === id);
