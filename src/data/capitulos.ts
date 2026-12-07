/**
 * Resúmenes de estudio organizados por tema, basados en el Libro para la Conducción en Chile (Clase B, CONASET)
 * y la Ley de Tránsito 18.290. Son apuntes propios: ante cualquier duda, manda el libro oficial.
 * Los puntos con `verificar` se cotejan contra el PDF oficial.
 */

import { CAPITULOS_EXTRA, DETALLE } from './detalle';

export interface Seccion {
  titulo: string;
  /** Páginas del libro de CONASET (feb. 2026) de donde sale la sección */
  paginas?: string;
  puntos: string[];
  nota?: string;
}

export interface DatoClave {
  valor: string;
  dato: string;
  verificar?: boolean;
}

export interface Capitulo {
  id: string;
  numero: number;
  titulo: string;
  bajada: string;
  doble?: boolean;
  datos: DatoClave[];
  secciones: Seccion[];
}

const RESUMEN: Capitulo[] = [
  {
    id: 'licencias',
    numero: 1,
    titulo: 'Licencias, requisitos y documentos',
    bajada: 'Qué permite la clase B, qué necesitas para obtenerla y qué debes llevar siempre en el auto.',
    datos: [
      { valor: '18 años', dato: 'Edad mínima para la licencia clase B' },
      { valor: '17 años', dato: 'Posible con escuela de conductores y autorización de padres; debes conducir acompañado hasta los 18' },
      { valor: '9 asientos', dato: 'Máximo de asientos (incluido el conductor) que permite la clase B' },
      { valor: '3.500 kg', dato: 'Peso bruto vehicular máximo para vehículos de carga con clase B' }
    ],
    secciones: [
      {
        titulo: 'Qué permite la clase B',
        puntos: [
          'Conducir vehículos motorizados de **3 o 4 ruedas** para transporte **particular** de personas, con capacidad de **hasta 9 asientos** incluido el conductor.',
          'Conducir vehículos de carga cuyo **peso bruto vehicular no supere 3.500 kg**.',
          'Puedes llevar remolque, siempre que el conjunto respete los límites de la clase.',
          'No permite transporte remunerado de pasajeros (eso exige licencia profesional clase A).'
        ]
      },
      {
        titulo: 'Las demás clases (para no confundirlas)',
        puntos: [
          '**Clase A** (A1 a A5): profesionales — taxis, buses, camiones y transporte remunerado.',
          '**Clase C**: motocicletas, motonetas y similares de 2 o 3 ruedas.',
          '**Clase D**: maquinaria automotriz (tractores, grúas, retroexcavadoras).',
          '**Clase E**: vehículos de tracción animal.',
          '**Clase F**: vehículos de las Fuerzas Armadas, Carabineros, PDI y Gendarmería.'
        ]
      },
      {
        titulo: 'Requisitos y pasos',
        puntos: [
          'Tener **18 años**. Excepcionalmente, a los **17** con autorización de tu madre, padre o representante legal y un curso aprobado en una **escuela de conductores**.',
          'Con 17 años debes conducir siempre con un acompañante en el **asiento delantero**, capaz de reemplazarte, que tenga licencia clase B (o superior) con **al menos 5 años de antigüedad**.',
          'Cédula de identidad vigente y domicilio en la comuna donde la pides.',
          'Aprobar el **examen psicotécnico y médico**, luego el **examen teórico** y por último el **examen práctico**.',
          'La municipalidad revisa tus antecedentes en el Registro Nacional de Conductores y el de Registro Civil.',
          'Si repruebas el teórico o el práctico, puedes repetirlo una vez dentro de **25 días hábiles** antes de volver a empezar el trámite.'
        ],
        nota: 'Cada municipalidad agenda horas a su manera y algunas piden documentos extra (como certificado de estudios). Revisa la web de tu Dirección de Tránsito antes de ir.'
      },
      {
        titulo: 'Documentos que debes portar al conducir',
        puntos: [
          '**Licencia de conducir** vigente y de la clase correspondiente.',
          '**Permiso de circulación** del año (se paga en la municipalidad; para autos particulares, en marzo).',
          '**Certificado de revisión técnica** y de emisiones contaminantes vigentes.',
          '**SOAP** (Seguro Obligatorio de Accidentes Personales) vigente: cubre lesiones y muerte de personas, **no daños materiales**.',
          '**Padrón** o certificado de inscripción del vehículo.'
        ]
      },
      {
        titulo: 'Vigencia y controles',
        puntos: [
          'La licencia no profesional se renueva con un **control periódico** (en general cada 6 años; menos si el médico lo indica o según tu edad).',
          'No renovar la licencia dentro del plazo legal es una infracción **menos grave**. Conducir sin haber obtenido nunca licencia es **gravísima**.'
        ]
      }
    ]
  },
  {
    id: 'conductor',
    numero: 2,
    titulo: 'El conductor: atención, fatiga y emociones',
    bajada: 'La mayoría de los siniestros se explican por factores humanos. Aquí está lo que depende de ti.',
    datos: [
      { valor: '~1 s', dato: 'Tiempo de reacción típico de un conductor atento (puede duplicarse con cansancio o distracción)' },
      { valor: '2 h', dato: 'Descanso recomendado en viajes largos: detente al menos cada 2 horas' },
      { valor: '0', dato: 'Uso permitido del celular en la mano mientras conduces' }
    ],
    secciones: [
      {
        titulo: 'Distracciones',
        puntos: [
          '**Ley No Chat**: está prohibido **manipular** (operar con una o ambas manos) el celular u otro aparato que no venga de fábrica en el auto, **incluso detenido** en una luz roja, un taco o un PARE. Solo se permite con **manos libres**. Es infracción **gravísima**.',
          'No cuentan como manos libres: el teléfono sujeto a la altura del oído, sostenido con el hombro, sobre las piernas o en la muñeca.',
          'El GPS se programa **antes de partir**, con el auto estacionado; en el trayecto solo recibes instrucciones por audio. Si debes contestar una llamada sin manos libres, detente en un lugar seguro.',
          'Mirar el celular 2 segundos a 50 km/h es avanzar casi 28 metros sin ver la vía.',
          'Comer, maquillarse o discutir también son distracciones peligrosas.'
        ]
      },
      {
        titulo: 'Fatiga y sueño',
        puntos: [
          'Señales de fatiga: bostezos, parpadeo frecuente, ojos pesados, no recordar los últimos kilómetros, salirse de la pista.',
          'Un **microsueño** de pocos segundos basta para un choque grave. La única solución real es **detenerse y dormir**.',
          'Abrir la ventana, subir el volumen o tomar café solo dan una sensación pasajera de alerta.',
          'En viajes largos: descansa cada 2 horas, comparte la conducción y evita conducir en tus horas habituales de sueño.'
        ]
      },
      {
        titulo: 'Estado físico y emocional',
        puntos: [
          'El enojo, la ansiedad y el estrés aumentan la agresividad y el riesgo. Si estás alterado, no conduzcas.',
          'Algunos **medicamentos** (antialérgicos, tranquilizantes, relajantes musculares) producen somnolencia: lee el prospecto o pregunta al médico.',
          'Revisa tu visión periódicamente y usa tus lentes si tu licencia lo exige.'
        ]
      },
      {
        titulo: 'Percepción del riesgo',
        puntos: [
          'Los conductores novatos tienden a sobreestimar su habilidad y subestimar el riesgo.',
          '**Conducción preventiva**: anticipa lo que pueden hacer los demás, deja márgenes y ten siempre una vía de escape.',
          'Mira lejos, revisa espejos cada pocos segundos y no te fijes en un solo punto.'
        ]
      }
    ]
  },
  {
    id: 'alcohol',
    numero: 3,
    titulo: 'Alcohol y drogas',
    bajada: 'Tema de pregunta doble. Las cifras de la ley Tolerancia Cero y la ley Emilia salen siempre.',
    doble: true,
    datos: [
      { valor: '> 0,3 g/l', dato: 'Desde aquí (y bajo 0,8) conduces "bajo la influencia del alcohol"' },
      { valor: '≥ 0,8 g/l', dato: 'Conducción en "estado de ebriedad"' },
      { valor: '3 meses', dato: 'Suspensión de licencia por conducir bajo la influencia (primera vez, sin daños)' },
      { valor: '2 años', dato: 'Suspensión de licencia por conducir en estado de ebriedad (primera vez, sin daños)' }
    ],
    secciones: [
      {
        titulo: 'Los límites legales',
        puntos: [
          '**Bajo la influencia del alcohol**: entre **0,31 y 0,79 gramos por mil** (g/l) de alcohol en la sangre.',
          '**Estado de ebriedad**: **0,8 g/l o más**.',
          'Conducir bajo la influencia de **drogas o estupefacientes** se sanciona igual que la ebriedad.',
          'Lo más seguro y lo que recomienda CONASET: **si vas a conducir, no bebas nada de alcohol**.'
        ]
      },
      {
        titulo: 'Sanciones principales',
        puntos: [
          'Bajo la influencia, sin daños: multa y **suspensión de la licencia por 3 meses** la primera vez; más en caso de reincidencia o si hay lesionados.',
          'Ebriedad, sin daños: multa, cancelación de licencia y presidio. La licencia queda **suspendida 2 años** la primera vez, **5 años** la segunda y se **cancela** la tercera.',
          'Con alcoholemia entre 0,3 y 0,5 g/l el riesgo de siniestro es el **doble**; entre 0,5 y 0,8 g/l es **cinco veces** mayor.',
          'Si causas lesiones gravísimas o la muerte en estado de ebriedad (**ley Emilia**), arriesgas presidio con **cárcel efectiva de al menos un año** y la **inhabilidad de por vida** para conducir.',
          'Negarte injustificadamente a la prueba de alcohol también tiene sanciones severas.'
        ],
        nota: 'Plazos cotejados con el Libro para la Conducción en Chile, clase B (CONASET, febrero 2026), págs. 50-51 y 142.'
      },
      {
        titulo: 'Cómo afecta el alcohol',
        puntos: [
          'Aumenta el **tiempo de reacción**, reduce la visión periférica (**visión de túnel**) y empeora el cálculo de distancias.',
          'Produce **falsa sensación de seguridad**: el conductor cree que conduce bien.',
          'Solo **el tiempo** elimina el alcohol de la sangre. El café, una ducha fría o comer no lo eliminan.',
          'Combinar alcohol con medicamentos o con cansancio multiplica sus efectos.'
        ]
      }
    ]
  },
  {
    id: 'velocidad',
    numero: 4,
    titulo: 'Velocidad y distancias',
    bajada: 'Tema de pregunta doble. Límites por zona y cómo la velocidad cambia la distancia para detenerte.',
    doble: true,
    datos: [
      { valor: '50 km/h', dato: 'Velocidad máxima en zonas urbanas (salvo señal que indique otra)' },
      { valor: '100 km/h', dato: 'Máxima en zona rural con una pista por sentido (vehículos livianos)' },
      { valor: '120 km/h', dato: 'Máxima en zona rural con 2 o más pistas por sentido (vehículos livianos)' },
      { valor: '× 4', dato: 'Si duplicas la velocidad, la distancia de frenado se multiplica por cuatro' }
    ],
    secciones: [
      {
        titulo: 'Límites de velocidad',
        puntos: [
          'En **zona urbana** la máxima es **50 km/h**, salvo que una señal indique otra (por ejemplo 30 km/h o 60 km/h).',
          'En **zona rural** con **una pista por sentido**, los vehículos livianos pueden circular hasta **100 km/h**; con **2 o más pistas en un mismo sentido**, hasta **120 km/h**.',
          'Buses, camiones y transporte escolar: máximo **90 km/h**; buses interurbanos: máximo **100 km/h**.',
          'La autoridad puede fijar otros límites con señales: **la señal manda** sobre el límite general de la zona.',
          'Exceder el límite en **más de 20 km/h** suspende la licencia de **5 a 45 días**; en **más de 60 km/h**, **6 meses**.',
          'El límite es un **máximo**: siempre debes ir a una **velocidad razonable y prudente** según el tránsito, el clima, la visibilidad y el estado de la vía.',
          'Tampoco puedes ir tan lento que entorpezcas el tránsito sin motivo.'
        ]
      },
      {
        titulo: 'Distancia de detención',
        puntos: [
          '**Distancia de detención = distancia de reacción + distancia de frenado.**',
          'Distancia de reacción: lo que avanzas mientras percibes el peligro y llevas el pie al freno (cerca de **1 segundo**): unos **15 m a 50 km/h**, 20 m a 70 km/h y 25 m a 90 km/h.',
          'Con pavimento bueno y seco necesitas unos **25 m para detenerte a 50 km/h** y unos **80 m a 100 km/h**.',
          'La distancia de frenado crece con el **cuadrado de la velocidad**: al doble de velocidad necesitas unas **cuatro veces** más metros para frenar.',
          'Con pavimento mojado, neumáticos gastados o una bajada, la distancia de frenado aumenta.'
        ]
      },
      {
        titulo: 'Distancia de seguimiento',
        puntos: [
          'En carretera usa la **"Regla de los Tres Segundos"**: cuando el vehículo de adelante pase un punto fijo (un árbol), cuenta "mil uno, mil dos, mil tres". Si llegas al punto antes de terminar, vas demasiado cerca.',
          'Aumenta la distancia con lluvia, de noche, con niebla, con pavimento en mal estado o detrás de vehículos pesados.',
          'Si te siguen muy de cerca, aumenta tu distancia con el de adelante para frenar más suave.'
        ]
      },
      {
        titulo: 'Velocidad y peatones',
        puntos: [
          'A mayor velocidad, menor campo visual y menos tiempo para reaccionar.',
          'Un peatón atropellado a 30 km/h tiene muchas más probabilidades de sobrevivir que uno atropellado a 50 km/h; por eso existen las zonas 30 y la reducción a 50 km/h en ciudad.'
        ]
      }
    ]
  },
  {
    id: 'seguridad',
    numero: 5,
    titulo: 'Cinturón, sillas para niños y casco',
    bajada: 'Tema de pregunta doble. Quién debe ir dónde y con qué sistema de retención.',
    doble: true,
    datos: [
      { valor: 'Todos', dato: 'Los ocupantes, adelante y atrás, deben usar cinturón' },
      { valor: '< 12 años', dato: 'Deben viajar en el asiento trasero' },
      { valor: '≤ 8 años', dato: 'Hasta los 8 años inclusive deben viajar en un sistema de retención infantil (SRI)' },
      { valor: '135 cm / 33 kg', dato: 'Niños de hasta esa estatura y peso también deben usar SRI' }
    ],
    secciones: [
      {
        titulo: 'Cinturón de seguridad',
        puntos: [
          'Es **obligatorio para todos los ocupantes**, en asientos delanteros y traseros.',
          'El conductor es responsable de que los pasajeros lo usen.',
          'Banda inferior sobre las **caderas** (no sobre el abdomen) y banda diagonal sobre el **hombro y el pecho**, sin pasar por el cuello ni bajo el brazo.',
          'El **airbag complementa** al cinturón, no lo reemplaza: sin cinturón, el airbag puede causar lesiones graves.',
          'En un choque a 50 km/h, un pasajero trasero sin cinturón puede impactar al de adelante con una fuerza de varias veces su peso.'
        ]
      },
      {
        titulo: 'Sistemas de retención infantil (SRI)',
        puntos: [
          'Los niños **menores de 12 años** deben viajar en el **asiento trasero**.',
          'Niños de **hasta 8 años inclusive** (hasta un día antes de cumplir 9), o de estatura **igual o menor a 135 cm y 33 kg**, deben viajar en un **SRI** adecuado a su peso y talla (silla o alzador).',
          'Los menores de 12 van atrás salvo en vehículos de **cabina simple**, y siempre con SRI o cinturón bien posicionado.',
          'No cumplir es **falta gravísima**: multa de **1,5 a 3 UTM** y **suspensión de licencia de 5 a 45 días**.',
          'Las sillas de **bebés** van **mirando hacia atrás**, idealmente en el asiento trasero.',
          '**Nunca** pongas una silla mirando hacia atrás delante de un **airbag activado**.',
          'Usa sillas certificadas, bien ancladas (ISOFIX o cinturón) y con el arnés ajustado.'
        ]
      },
      {
        titulo: 'Apoyacabezas',
        puntos: [
          'Su borde superior debe quedar a la altura de la parte superior de la cabeza (o al menos de los ojos/orejas) y lo más cerca posible de la nuca.',
          'Bien ajustado previene el "latigazo cervical" en choques por alcance.'
        ]
      },
      {
        titulo: 'Casco y elementos de seguridad en dos ruedas',
        puntos: [
          'En moto, **casco obligatorio** para conductor y acompañante, abrochado y certificado.',
          'Los ciclistas también deben usar **casco**; de noche, luces y elementos reflectantes.'
        ]
      }
    ]
  },
  {
    id: 'vulnerables',
    numero: 6,
    titulo: 'Peatones, ciclistas y motociclistas',
    bajada: 'Los usuarios más vulnerables de la vía y lo que la ley de convivencia vial exige respecto de ellos.',
    datos: [
      { valor: '1,5 m', dato: 'Distancia lateral mínima al adelantar a un ciclista' },
      { valor: 'Peatón', dato: 'Tiene preferencia en pasos peatonales sin semáforo y al virar' },
      { valor: 'Bastón blanco', dato: 'Identifica a una persona ciega: siempre tiene preferencia' }
    ],
    secciones: [
      {
        titulo: 'Peatones',
        puntos: [
          'En un **paso peatonal sin semáforo (cebra)** el peatón tiene **preferencia**: detente y déjalo cruzar.',
          'Al **virar** en una intersección, cede el paso a los peatones que cruzan la calle hacia la que entras, aunque tengas luz verde.',
          'Atención especial a **niños** (impredecibles), **adultos mayores** (más lentos) y personas con **discapacidad**.',
          'Un peatón con **bastón blanco** o acompañado de perro guía tiene siempre preferencia.',
          'Cuidado junto a buses detenidos en paraderos: pueden aparecer peatones por delante del bus.'
        ]
      },
      {
        titulo: 'Ciclistas',
        puntos: [
          'Al adelantar a un ciclista, deja una **distancia lateral mínima de 1,5 metros** y reduce la velocidad.',
          'Los ciclistas circulan por la **ciclovía**; si no hay, por la **calzada**, por la pista derecha.',
          'Antes de abrir la puerta, mira el espejo y por sobre el hombro: el "portazo" a ciclistas es un siniestro frecuente.',
          'No estaciones ni te detengas en ciclovías.',
          'Al virar a la derecha, revisa si viene un ciclista por tu derecha.'
        ]
      },
      {
        titulo: 'Motociclistas',
        puntos: [
          'Son pequeños y se pierden fácilmente en los **puntos ciegos**: revisa espejos y gira la cabeza antes de cambiar de pista.',
          'Calcular su velocidad es difícil: espera antes de cruzar delante de una moto.',
          'Respeta su espacio en la pista como si fuera un auto.'
        ]
      },
      {
        titulo: 'Vehículos silenciosos y electromovilidad',
        puntos: [
          'Los autos **eléctricos** e híbridos casi no hacen ruido a baja velocidad: los peatones pueden no oírlos. Si conduces uno, anticipa más.'
        ]
      }
    ]
  },
  {
    id: 'circulacion',
    numero: 7,
    titulo: 'Normas de circulación y preferencia de paso',
    bajada: 'Quién pasa primero, cómo virar, adelantar, usar rotondas y responder a vehículos de emergencia.',
    datos: [
      { valor: 'Derecha', dato: 'En un cruce sin señales, tiene preferencia quien viene por tu derecha' },
      { valor: 'Rotonda', dato: 'Tiene preferencia quien ya circula dentro de ella' },
      { valor: 'Izquierda', dato: 'Se adelanta siempre por la izquierda' }
    ],
    secciones: [
      {
        titulo: 'Reglas generales',
        puntos: [
          'Se circula por la **derecha** de la calzada.',
          'En vías de varias pistas en el mismo sentido, usa la derecha para circular y la izquierda para adelantar o virar a la izquierda.',
          'Cambia de pista solo cuando sea seguro: **espejo, señalizar, mirar el punto ciego, maniobrar**.',
          'Las indicaciones de un **Carabinero** prevalecen sobre semáforos y señales; los semáforos, sobre las señales verticales y demarcaciones.'
        ]
      },
      {
        titulo: 'Intersecciones y preferencia de paso',
        puntos: [
          '**PARE**: detención total en la línea de detención y luego cede el paso a todos.',
          '**CEDA EL PASO**: reduce la velocidad y detente si es necesario para dejar pasar.',
          'En una **intersección sin señalización**, tiene preferencia el vehículo que se acerca **por la derecha**.',
          'No entres a un cruce si no hay espacio para salir de él: no bloquees la intersección.',
          'Al salir de un estacionamiento, garaje o camino particular, cedes el paso a todos.'
        ]
      },
      {
        titulo: 'Rotondas',
        puntos: [
          'Tiene preferencia el vehículo que **ya circula dentro** de la rotonda.',
          'Para salir, ubícate con anticipación en la pista exterior y **señaliza a la derecha**.'
        ]
      },
      {
        titulo: 'Virajes',
        puntos: [
          'Señaliza con anticipación y ubícate en la pista correspondiente: **derecha para virar a la derecha, izquierda para virar a la izquierda** (en vías de doble sentido, junto al eje central).',
          'Al virar, cede el paso a peatones y ciclistas que cruzan.',
          'El **viraje en U** está prohibido donde haya señal que lo prohíba, en curvas, cimas, puentes, túneles y donde no haya visibilidad suficiente.'
        ]
      },
      {
        titulo: 'Adelantamiento',
        puntos: [
          'Se adelanta por la **izquierda**, señalizando y con espacio suficiente para volver a tu pista sin cortarle el paso al adelantado.',
          '**Prohibido adelantar**: en curvas y cimas sin visibilidad, en cruces, en pasos peatonales, en puentes, túneles y cruces ferroviarios, y donde la **línea central es continua**.',
          'Si te están adelantando, **no aumentes la velocidad** y facilita la maniobra.'
        ]
      },
      {
        titulo: 'Vehículos de emergencia y cruces ferroviarios',
        puntos: [
          'Ante bomberos, ambulancias o policía con **sirena y balizas**, cede el paso: arrímate a la derecha y detente si es necesario.',
          'En un **cruce ferroviario** el tren siempre tiene preferencia. Detente ante la señal, mira a ambos lados y no cruces si no hay espacio al otro lado de la vía.'
        ]
      },
      {
        titulo: 'Luces y bocina',
        puntos: [
          'Usa luces desde **media hora después** de la puesta de sol hasta **media hora antes** de su salida, siempre en vías interurbanas y cada vez que la visibilidad sea reducida (lluvia, niebla, túneles).',
          'Cambia a **luces bajas** cuando te cruzas con otro vehículo o vas detrás de uno, para no encandilar.',
          'La **bocina** solo se usa para evitar un siniestro; no para saludar ni apurar.'
        ]
      }
    ]
  },
  {
    id: 'senales',
    numero: 8,
    titulo: 'Señales de tránsito',
    bajada: 'Cómo leer una señal por su forma y color. El catálogo completo está en el módulo de Señales.',
    datos: [
      { valor: 'Octágono rojo', dato: 'Solo lo usa la señal PARE' },
      { valor: 'Triángulo invertido', dato: 'Solo lo usa CEDA EL PASO' },
      { valor: 'Rombo amarillo', dato: 'Señal preventiva: advierte un peligro' },
      { valor: 'Rombo naranja', dato: 'Señal transitoria: obras en la vía (la primera, "Trabajos en la vía", es amarilla)' },
      { valor: 'Blanco', dato: 'Color del eje central de la calzada (amarillo solo en montaña con nieve)' }
    ],
    secciones: [
      {
        titulo: 'Jerarquía',
        puntos: [
          '1° Indicaciones de **Carabineros** o personal autorizado.',
          '2° **Semáforos**.',
          '3° **Señales verticales**.',
          '4° **Demarcaciones** en el pavimento.',
          'Si hay contradicción, manda la de mayor jerarquía.'
        ]
      },
      {
        titulo: 'Tipos de señales verticales',
        puntos: [
          '**Reglamentarias**: prioridades, prohibiciones, restricciones, obligaciones y autorizaciones. En general son **circulares** (o rectangulares) con **orla roja** y símbolo negro; las prohibiciones agregan una **franja diagonal roja**. Excepciones: PARE, CEDA EL PASO, Fin de restricción, Paso obligado (azul), Permitido virar con luz roja (anillo verde) y Solo bicicletas. Desobedecerlas es infracción.',
          '**Fin de restricción**: círculo con franjas diagonales grises; termina la restricción que muestra adentro (por ejemplo, No adelantar).',
          '**De advertencia de peligro (preventivas)**: **rombos amarillos** con símbolo negro, salvo la **Cruz de San Andrés**. Las de usuarios vulnerables (escolares, peatones) pueden ser de un amarillo verdoso. Después de una preventiva, **evita adelantar**.',
          '**Informativas**: cuadradas o rectangulares. **Verdes** en caminos y calles, **azules** en **autopistas y autovías** y para **servicios**, y **café** para atractivos turísticos.',
          '**Transitorias**: por trabajos en la vía; color **naranja**. La única excepción es la primera, **"Trabajos en la vía"**, que es **amarilla**.'
        ]
      },
      {
        titulo: 'Demarcaciones',
        puntos: [
          'En Chile el **eje central es blanco**. Solo en **caminos de montaña con nieve** el eje y los bordes pueden ser **amarillos**.',
          '**Línea segmentada** (puede llevar tachas blancas): se puede traspasar avisando antes y si no pones a nadie en riesgo.',
          '**Línea continua** (puede llevar **tachas rojas**): no hay condiciones seguras para traspasarla.',
          '**Línea mixta**: solo la puede traspasar quien tiene la parte **segmentada** de su lado.',
          '**Borde de calzada**: separa la **berma**; no circules por ella. En zona rural puedes usarla solo en una emergencia.',
          '**Franja amarilla** junto a la solera: prohibido estacionar a lo largo de ella.',
          '**Cuadrícula amarilla** en un cruce (no bloquear cruce): entra solo si hay espacio para salir.',
          'En un **paso de cebra** el peatón tiene prioridad. Aunque la línea de detención no esté pintada, se ubica imaginariamente **al menos 1 metro antes** del paso.',
          '**Áreas achuradas**: no circules ni estaciones sobre ellas.'
        ]
      },
      {
        titulo: 'Semáforos',
        puntos: [
          '**Rojo**: detente antes de la línea de detención. Pasarlo es **infracción gravísima**.',
          '**Rojo intermitente**: indica **CEDA EL PASO**; continúa cuando verifiques que no vienen vehículos por la otra vía.',
          '**Amarillo**: detente antes del cruce, porque viene la roja. Si estás tan cerca que no puedes detenerte con seguridad, o ya estás dentro, continúa con precaución.',
          '**Amarillo intermitente**: advierte peligro; acércate a velocidad reducida y continúa con precaución.',
          '**Rojo con flecha verde**: puedes entrar solo para seguir en la dirección de la flecha, respetando a peatones y vehículos que circulan reglamentariamente.',
          '**Cruces ferroviarios**: luces **blancas y rojas**. La roja (o dos rojas alternadas) avisa que viene un tren; la blanca indica que no viene, pero igual verifica que el cruce esté despejado.',
          '**Semáforos de buses**: solo afectan a la pista exclusiva; el verde puede ser reemplazado por **blanco**.',
          'En un viraje con luz verde, los **ciclistas** del cabezal de ciclovía tienen la preferencia.'
        ]
      }
    ]
  },
  {
    id: 'estacionar',
    numero: 9,
    titulo: 'Detención y estacionamiento',
    bajada: 'Dónde no puedes estacionar, cómo hacerlo en pendiente y qué hacer si tu auto queda en panne.',
    datos: [
      { valor: 'Derecha', dato: 'Se estaciona al lado derecho, en el sentido del tránsito y paralelo a la solera' },
      { valor: 'Balizas', dato: 'Enciéndelas siempre que te detengas por emergencia' }
    ],
    secciones: [
      {
        titulo: 'Prohibido estacionar o detenerse',
        puntos: [
          'Sobre **pasos peatonales**, veredas, bandejones y **ciclovías**.',
          'En **doble fila**.',
          'En **curvas, cimas**, puentes, túneles y cruces ferroviarios.',
          'En **paraderos** de transporte público y frente a entradas de vehículos.',
          'Frente a **grifos** y cerca de las esquinas.',
          'En estacionamientos para **personas con discapacidad** sin la credencial correspondiente.',
          'Donde lo prohíba una señal o la solera pintada.'
        ]
      },
      {
        titulo: 'Estacionar en pendiente',
        puntos: [
          'Aplica el **freno de mano** y deja una marcha puesta (o P en automático).',
          '**Bajada con solera**: gira las ruedas **hacia la solera**.',
          '**Subida con solera**: gira las ruedas **hacia el centro de la calzada**, para que la rueda se apoye en la solera si el auto retrocede.',
          'Sin solera: ruedas hacia el borde del camino.'
        ]
      },
      {
        titulo: 'Detención por emergencia',
        puntos: [
          'Sal de la calzada lo más que puedas y enciende las **luces de emergencia (balizas)**.',
          'Ponte el **chaleco reflectante** antes de bajar y coloca los **triángulos** de emergencia con anticipación, **excepto en la calzada de una autopista**, donde es demasiado peligroso.',
          'En autopista, los ocupantes bajan por la **puerta derecha** y esperan cerca del auto, pero lejos de la calzada y de la berma.'
        ]
      }
    ]
  },
  {
    id: 'adversas',
    numero: 10,
    titulo: 'Condiciones adversas y vías especiales',
    bajada: 'Lluvia, niebla, noche, montaña, autopistas, túneles y qué hacer ante un sismo.',
    datos: [
      { valor: 'Bajas', dato: 'Luces correctas con niebla (más neblineros); nunca altas' },
      { valor: 'Marcha baja', dato: 'Usa freno motor en bajadas largas; nunca bajes en neutro' }
    ],
    secciones: [
      {
        titulo: 'Lluvia e hidroplaneo',
        puntos: [
          'Reduce la velocidad y **aumenta la distancia** de seguimiento: el pavimento mojado alarga la frenada.',
          'Las primeras lluvias son las más resbaladizas (aceite y polvo acumulado).',
          '**Hidroplaneo** (el neumático flota sobre el agua): **suelta el acelerador**, no frenes bruscamente y mantén el volante firme y recto hasta recuperar adherencia.'
        ]
      },
      {
        titulo: 'Niebla y noche',
        puntos: [
          'Con niebla usa **luces bajas** y neblineros; las altas rebotan en la niebla y te encandilan.',
          'De noche, si te encandila otro vehículo, **mira hacia el borde derecho** de la calzada y reduce la velocidad.',
          'Mantén limpios parabrisas, espejos y focos.'
        ]
      },
      {
        titulo: 'Montaña, nieve y bajadas',
        puntos: [
          'En bajadas largas usa una **marcha baja (freno motor)** para no recalentar los frenos.',
          'Nunca bajes en **neutro**: pierdes control y freno motor.',
          'Con nieve o hielo: cadenas cuando se exijan, movimientos suaves y mucha distancia.'
        ]
      },
      {
        titulo: 'Autopistas y túneles',
        puntos: [
          'Incorpórate usando la **pista de aceleración** hasta igualar la velocidad del flujo, y sal por la **pista de desaceleración**.',
          'En autopistas está prohibido retroceder, virar en U y detenerse salvo emergencia.',
          'Las autopistas urbanas con cobro electrónico exigen **TAG** (o pase diario).',
          'En túneles: enciende luces, no adelantes, no te detengas.'
        ]
      },
      {
        titulo: 'Sismos y tsunami',
        puntos: [
          'Si hay un **sismo** mientras conduces: reduce la velocidad, detente en un lugar seguro lejos de puentes, pasos sobre nivel, postes y cables, y espera dentro del vehículo.',
          'En zona costera, si el sismo te impide mantenerte en pie o hay alerta de **tsunami**, evacúa hacia zonas altas siguiendo las vías de evacuación (idealmente a pie para no bloquear el tránsito).'
        ],
        nota: 'Este tema no aparece en el libro de CONASET: está aquí como recomendación de seguridad.'
      }
    ]
  },
  {
    id: 'vehiculo',
    numero: 11,
    titulo: 'El vehículo, mantención y electromovilidad',
    bajada: 'Revisiones básicas antes de conducir, testigos del tablero y lo nuevo sobre autos eléctricos.',
    datos: [
      { valor: '1,6 mm', dato: 'Profundidad mínima de la banda de rodado de los neumáticos' },
      { valor: 'Rojo', dato: 'Testigo rojo en el tablero: detente apenas sea seguro' },
      { valor: 'En frío', dato: 'La presión de los neumáticos se mide con ellos fríos' }
    ],
    secciones: [
      {
        titulo: 'Revisión antes de conducir',
        puntos: [
          '**Neumáticos**: presión según el fabricante (etiqueta en el marco de la puerta o en el manual), medida en frío, sin cortes y con banda de rodado suficiente. Incluye la rueda de repuesto.',
          '**Luces**: bajas, altas, intermitentes, freno, retroceso y patente.',
          '**Niveles**: aceite del motor, refrigerante, líquido de frenos y del limpiaparabrisas.',
          '**Frenos**: pedal firme; si se va al fondo o el auto se desvía al frenar, revisa de inmediato.',
          'Espejos y asiento ajustados antes de partir.'
        ]
      },
      {
        titulo: 'Testigos del tablero',
        puntos: [
          '**Rojo**: falla grave o peligro (aceite, temperatura, frenos, batería). Detente en cuanto sea seguro.',
          '**Amarillo/ámbar**: advertencia; revisa pronto (check engine, ABS, presión de neumáticos).',
          '**Verde o azul**: informativo (luces, intermitentes, control crucero). El azul indica luces altas.',
          'Todos están en el módulo de Señales → Vehículo.'
        ]
      },
      {
        titulo: 'Electromovilidad',
        puntos: [
          'Los vehículos eléctricos **aceleran de inmediato** y son **silenciosos**.',
          'El **freno regenerativo** recupera energía al soltar el acelerador: el auto desacelera más que uno a combustión.',
          'Carga solo en **cargadores certificados** o instalaciones eléctricas declaradas; no uses alargadores domésticos.',
          'Los cables de **alto voltaje** son de color **naranjo**: no los toques tras un choque.',
          'El indicador **READY** muestra que el auto está encendido aunque no haga ruido.'
        ]
      },
      {
        titulo: 'Revisión técnica',
        puntos: [
          'Es obligatoria y periódica; certifica condiciones de seguridad y emisiones.',
          'Circular con la revisión técnica vencida es infracción.'
        ]
      }
    ]
  },
  {
    id: 'siniestros',
    numero: 12,
    titulo: 'Qué hacer en un siniestro de tránsito',
    bajada: 'Proteger, avisar, socorrer. Números de emergencia y obligaciones legales.',
    datos: [
      { valor: '131', dato: 'Ambulancia (SAMU)' },
      { valor: '132', dato: 'Bomberos' },
      { valor: '133', dato: 'Carabineros' },
      { valor: 'P·A·S', dato: 'Proteger, Avisar, Socorrer' }
    ],
    secciones: [
      {
        titulo: 'P · A · S',
        puntos: [
          '**Proteger**: detente en un lugar seguro, enciende balizas, ponte el chaleco y señaliza con triángulos. Apaga el motor de los vehículos involucrados.',
          '**Avisar**: llama al **131** (ambulancia), **132** (bomberos) o **133** (Carabineros) e indica lugar exacto y número de heridos.',
          '**Socorrer**: atiende a los heridos sin exponerte; tranquilízalos y abrígalos.'
        ]
      },
      {
        titulo: 'Con los heridos',
        puntos: [
          '**No muevas** a un herido, salvo peligro inminente (incendio, riesgo de ser atropellado).',
          '**No quites el casco** a un motociclista accidentado.',
          'No des de beber ni de comer a los lesionados.',
          'Si hay hemorragia, presiona la herida con un paño limpio.'
        ]
      },
      {
        titulo: 'Obligaciones legales',
        puntos: [
          'Todo conductor involucrado debe **detenerse**, **prestar ayuda** y **dar cuenta** a Carabineros si hay lesionados o fallecidos.',
          'Si hay lesionados o fallecidos, **no muevas los vehículos** hasta que llegue Carabineros.',
          'Si solo hay **daños materiales**, retira los vehículos para no entorpecer el tránsito e **intercambia datos** (nombre, RUT, licencia, seguro, patente).',
          '**Huir** del lugar sin prestar ayuda es un delito gravemente sancionado.'
        ]
      }
    ]
  },
  {
    id: 'sanciones',
    numero: 13,
    titulo: 'Infracciones y sanciones',
    bajada: 'Cómo se clasifican las infracciones y qué consecuencias tienen.',
    datos: [
      { valor: '4 tipos', dato: 'Gravísimas, graves, menos graves y leves' },
      { valor: 'UTM', dato: 'Las multas se expresan en Unidades Tributarias Mensuales' }
    ],
    secciones: [
      {
        titulo: 'Clasificación',
        puntos: [
          '**Gravísimas**: pasar con **luz roja** o no respetar un **PARE**; conducir **sin licencia**; llevar **menores de 12 adelante**; no usar **SRI** con niños de hasta 8 años; **manipular el celular** (salvo manos libres); conducir sin placa patente o con ella oculta; exceder el límite **entre 20 y 60 km/h**.',
          '**Graves**: conducir en malas condiciones físicas o psíquicas; exceder **de 11 a 20 km/h**; adelantar en puentes, túneles, cruces ferroviarios, curvas, cimas o pasos peatonales (o a menos de 200 m de ellos); **no usar el cinturón** o no exigirlo; desobedecer a Carabineros; conducir **en contra del sentido** del tránsito; no respetar la preferencia de un peatón; no bajar las luces altas; neumáticos en mal estado; sin revisión técnica, SOAP o permiso de circulación.',
          '**Menos graves**: estacionar donde está prohibido; no señalizar antes de virar; virar en U donde está prohibido; no ceder a un vehículo de emergencia; no conducir dentro de la pista; exceder **hasta 10 km/h**; no renovar la licencia a tiempo.',
          '**Leves**: todas las demás infracciones que no estén en las categorías anteriores.',
          'Multas según la Ley 18.290: gravísimas **1,5 a 3 UTM**; graves **1 a 1,5 UTM**; menos graves **0,5 a 1 UTM**; leves **0,2 a 0,5 UTM**.'
        ],
        nota: 'Clasificación según el libro de CONASET (feb. 2026), págs. 142-145. El libro solo da el monto de las gravísimas; los demás montos vienen de la Ley de Tránsito.'
      },
      {
        titulo: 'Consecuencias',
        puntos: [
          'Las infracciones graves y gravísimas quedan anotadas en el **Registro Nacional de Conductores**.',
          'Acumular **dos infracciones gravísimas o graves en 12 meses** suspende la licencia.',
          'Suspensiones directas: más de 20 km/h sobre el límite, luz roja o PARE, menores de 12 adelante, sin SRI o con el celular en la mano: **5 a 45 días**. Más de 60 km/h sobre el límite: **6 meses**.',
          'Algunas conductas, como manejar en estado de ebriedad causando daños, son **delitos** con penas de cárcel.'
        ]
      }
    ]
  },
  {
    id: 'eficiente',
    numero: 14,
    titulo: 'Conducción eficiente y responsable',
    bajada: 'Ahorrar combustible y contaminar menos también es conducir más seguro.',
    datos: [
      { valor: 'Anticipar', dato: 'La regla de oro: mirar lejos y evitar frenazos y aceleraciones bruscas' }
    ],
    secciones: [
      {
        titulo: 'Técnicas',
        puntos: [
          'Acelera de forma suave y cambia a una **marcha más alta** pronto.',
          '**Anticipa**: suelta el acelerador antes de una luz roja en vez de frenar al final.',
          'Mantén una velocidad constante y la presión correcta de los neumáticos.',
          'Evita la carga innecesaria y los portaequipajes vacíos en el techo.',
          'El aire acondicionado y las ventanas abiertas a alta velocidad aumentan el consumo.',
          'Apaga el motor si te detendrás más de **1 minuto** (no en un semáforo normal).'
        ]
      }
    ]
  }
];

/** Cada tema: primero el resumen y después el detalle del libro. */
export const CAPITULOS: Capitulo[] = [...RESUMEN.map((c) => ({ ...c, secciones: [...c.secciones, ...(DETALLE[c.id] ?? [])] })), ...CAPITULOS_EXTRA];

export const capituloPorId = (id: string) => CAPITULOS.find((c) => c.id === id);
