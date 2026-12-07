/**
 * Detalle del libro por tema: completa los resúmenes de capitulos.ts con el resto de la materia del
 * Libro para la Conducción en Chile, clase B (CONASET, febrero 2026). Redacción propia.
 * `paginas` son las páginas del libro de donde sale cada sección, para poder cotejarla.
 */
import type { Capitulo, Seccion } from './capitulos';

export const DETALLE: Record<string, Seccion[]> = {
  licencias: [
    {
      titulo: 'Oportunidades y plazos del proceso',
      paginas: '168-169',
      puntos: [
        'La licencia se obtiene en la **comuna donde resides**. No todas las municipalidades otorgan licencias.',
        'Cada proceso te da **dos oportunidades** por examen: si repruebas, puedes repetirlo **una sola vez**.',
        'Plazo para repetir el teórico o el práctico: **25 días hábiles** desde la primera reprobación. Puedes pedir prórroga con un motivo justificado, antes de que venza el plazo.',
        'Si vuelves a reprobar o no vas, la licencia se **deniega**. Tras la primera denegación esperas **30 días hábiles** para empezar otro proceso; desde la segunda, **6 meses** cada vez.',
        'La **idoneidad moral** se revisa con tu informe de antecedentes y el Registro Nacional de Conductores.',
        'Te evalúan visión, audición, reacción y coordinación, además de una entrevista médica.',
        'Si hiciste el curso en una **escuela de conductores**, ella debe facilitarte el vehículo para el examen práctico.'
      ]
    },
    {
      titulo: 'Documentos del vehículo en detalle',
      paginas: '139-140',
      puntos: [
        'Sin **placa patente, permiso de circulación o SOAP**, Carabineros o inspectores municipales pueden **retirar el vehículo** de circulación.',
        'La **Placa Patente Única** la otorga el **Registro Civil**, que lleva el Registro Nacional de Vehículos Motorizados. Al comprar un auto debes inscribirlo a tu nombre.',
        '**Ley Patente Cero Días** (febrero de 2023): todo vehículo nuevo se entrega con sus placas ya instaladas.',
        'El **permiso de circulación** es un impuesto anual municipal. Para pagarlo necesitas **revisión técnica** y **SOAP** vigentes.',
        'El **SOAP** cubre muerte y lesiones del conductor, pasajeros y terceros, **sin importar quién tuvo la culpa**. Se contrata cada año.',
        'Los vehículos nuevos usan el **certificado de homologación individual** en lugar de la revisión técnica.'
      ]
    },
    {
      titulo: 'Mes de la revisión técnica según la patente',
      paginas: '140',
      puntos: [
        'Depende del **último dígito** de la patente: **9** enero, **0** febrero, **1** abril, **2** mayo, **3** junio, **4** julio, **5** agosto, **6** septiembre, **7** octubre, **8** noviembre.',
        'También puedes hacerla el **mes anterior** al que te corresponde.',
        'En **marzo** y **diciembre** no hay dígito asignado: marzo es el mes del permiso de circulación.'
      ],
      nota: 'El calendario puede cambiar: el libro recomienda confirmarlo siempre en www.prt.cl.'
    },
    {
      titulo: 'Restricciones de la licencia y remolques',
      paginas: '114, 141-142',
      puntos: [
        'Tu licencia puede tener **restricciones**: horario, zona, vehículo adaptado, lentes o audífono. Debes cumplirlas siempre que conduzcas.',
        'Si tu licencia fue **retenida**, la reemplazas con el permiso provisional del tribunal o la boleta de citación al juzgado.',
        'Con clase B puedes llevar un **remolque ligero** cuyo peso no supere la tara del vehículo que lo arrastra, y con un peso total de hasta **3.500 kg**.'
      ]
    }
  ],

  conductor: [
    {
      titulo: 'Cómo engaña la vista',
      paginas: '37-40',
      puntos: [
        '**Densidad de pauta**: donde hay muchos objetos juntos, parecen más lejanos de lo que están.',
        '**Perspectiva lineal**: las líneas que convergen parecen juntarse más lejos de lo real.',
        '**Tamaño relativo**: entre objetos iguales, el más distante se ve más pequeño.',
        '**Sobrecubrimiento**: el objeto que tapa a otro parece estar más cerca.',
        'Más allá de unos **50 m** juzgas las distancias por pistas del entorno. Con niebla, oscuridad o encandilamiento esas pistas fallan.',
        'Errores típicos: creer que una curva va hacia el otro lado, confundir un auto con un foco apagado con una **moto**, o ver más lejos un vehículo con **focos sucios**.'
      ]
    },
    {
      titulo: 'Visión, encandilamiento y visibilidad',
      paginas: '40-43',
      puntos: [
        'Con la **visión periférica** descubres las cosas y con la **visión directa** las reconoces. El campo visual normal es de algo más de **180°**.',
        'El ojo tarda en **adaptarse** al pasar de la luz a la oscuridad, por ejemplo al entrar o salir de un túnel.',
        'Si quedas cegado por unos focos, tu distancia de visibilidad es de **0 metros**.',
        'Al cruzarte con otro vehículo con luces bajas ves solo unos **15 a 20 m**.',
        'La ropa oscura refleja el **5%** de la luz, la blanca el **80%** y los materiales reflectantes entre **90 y 98%**.',
        'Quien recién empieza tiende a mirar cerca del auto y a fijar la vista en un punto. Con experiencia se aprovecha mejor la visión periférica.'
      ]
    },
    {
      titulo: 'Percepción selectiva y cálculo del cruce',
      paginas: '41-44',
      puntos: [
        '**Percepción selectiva**: el cerebro elige qué atender según lo que esperas, necesitas o tu estado de alerta. Lo que **no esperas** ver lo descubres tarde o no lo ves.',
        'La **prisa** hace que dejes fuera de tu atención justo las señales de peligro.',
        '**Punto de encuentro**: el cerebro supone que el vehículo que viene de frente va a tu misma velocidad. Si va más rápido, se cruzarán **más cerca de ti** de lo que calculas.',
        '**Visión de túnel**: el campo visual baja de unos **100° a 35 km/h** a **70° a 65 km/h**, **42° a 100 km/h** y **30° a 130 km/h**. También la causan el estrés, las drogas y algunos medicamentos.'
      ]
    },
    {
      titulo: 'Tiempo de reacción y experiencia',
      paginas: '37, 40',
      puntos: [
        'Ante situaciones reales y **complejas**, el grupo que reacciona más rápido es el de **35 a 50 años**. Los jóvenes solo ganan en la reacción simple, cuando saben qué señal va a aparecer.',
        'Quien va **más lento** logra detenerse antes que quien tiene mejores reflejos.',
        'Los principiantes sufren siniestros **sin otro vehículo involucrado** unas **10 veces** más que los conductores con experiencia.'
      ]
    },
    {
      titulo: 'Conductores jóvenes y madurez',
      paginas: '45-48',
      puntos: [
        'Los jóvenes tienen más riesgo por autoafirmación, exceso de confianza, exhibirse en grupo, competir y dejarse llevar por la publicidad.',
        'Cinco factores explican que acepten más peligro: **actitud** ante el tránsito, **atribuir los errores a otros**, poca **experiencia**, exceso de confianza en su **control** y baja **percepción del riesgo**.',
        'Requisitos de una conducción segura: raciocinio y decisión, adaptarse a la realidad, **identidad**, **autocontrol**, **responsabilidad**, **empatía** y manejo de la **presión social**.',
        'La **presión del grupo** puede ser negativa (correr, exhibirse, llevar gente de más) o positiva, si el grupo valora la seguridad.'
      ]
    },
    {
      titulo: 'Cinco conductas de riesgo',
      paginas: '48-49',
      puntos: [
        '**Impulsividad**: actuar sin pensar en las consecuencias.',
        '**No asumir la culpa**: culpar siempre a otros impide aprender de los errores.',
        '**Represión**: dejar de lado la conciencia del peligro porque estorba a tu objetivo, por ejemplo llegar a la hora.',
        '**Formación de reacción**: una persona insegura o tímida se muestra agresiva o atrevida para compensarlo.',
        '**Validación**: querer demostrar lo bien que conduces o defender tu derecho a toda costa.'
      ]
    },
    {
      titulo: 'Enfermedades que afectan la conducción',
      paginas: '56-59',
      puntos: [
        'Las de mayor riesgo son los **trastornos neurológicos**, seguidos de la adicción a medicamentos y la **diabetes**.',
        '**Hipertensión**: mareos o pérdida de conciencia. **Angina y arritmia**: pérdida de concentración o atención. Después de un **infarto** se aconseja esperar **3 meses** para conducir.',
        '**Apnea del sueño**: somnolencia y falta de concentración. **Epilepsia**: ataques repentinos. **Demencias**: desorientación.',
        '**Alergias y resfríos**: un estornudo de un segundo a 90 km/h equivale a **25 metros** sin atender la vía.',
        'Si eres alérgico: ventanas cerradas, ventilación limpia, lentes de sol, y evita conducir al **amanecer** y por zonas **húmedas**.',
        '**Estrés**: un poco puede mejorar el rendimiento, pero en exceso provoca reacciones impulsivas, rigidez, pasividad o pánico.',
        '**Depresión**: ensimismamiento, sueño y reacciones desproporcionadas. Evita conducir de noche, por mucho tiempo o en rutas monótonas.',
        'Con una enfermedad crónica: conoce los síntomas de una crisis, no cambies ni abandones el tratamiento por tu cuenta y no conduzcas en fase aguda.'
      ]
    },
    {
      titulo: 'Medicamentos y conducción',
      paginas: '60-61',
      puntos: [
        'Algunos **antihistamínicos** (antialérgicos) implican un riesgo equivalente a conducir con **0,5 a 0,8 g/l** de alcohol. Existen otros que no dan sueño: pregunta al médico.',
        '**Ansiolíticos, sedantes e hipnóticos**: sueño. **Antidepresivos**: sueño, mareo, visión borrosa y peor coordinación.',
        '**Antipsicóticos**: sueño, visión borrosa y fatiga. **Psicoestimulantes**: euforia y exceso de confianza.',
        '**Analgésicos**, sobre todo narcóticos: sueño, euforia y mareo. **Antitusivos**: sueño.',
        'Nunca mezcles medicamentos con **alcohol** ni te automediques.'
      ]
    },
    {
      titulo: 'Sueño y fatiga en detalle',
      paginas: '62-66',
      puntos: [
        'Entre el **15 y el 30%** de los siniestros se relaciona con el sueño.',
        'Horas más peligrosas: entre las **3 y las 5** de la madrugada y entre las **14 y las 16**, aunque hayas dormido bien.',
        '**Microsueño**: te duermes unos segundos sin darte cuenta y normalmente no lo recuerdas.',
        'Fases del cansancio: desinterés y primeros bostezos; luego boca seca, **sensación de frío**, párpados que se cierran y velocidad irregular; al final, cabeceo. No subas la calefacción: da más sueño.',
        'Favorecen el sueño: dormir poco o mal, los turnos cambiantes, las rutas monótonas, el alcohol, los sedantes y las comidas abundantes.',
        'Café, mate y energéticas ayudan por un momento, pero después viene un **efecto rebote**: el sueño aparece de golpe.',
        'La principal causa de **fatiga** es conducir mucho tiempo seguido sin descansar bien. También influyen el calor, la mala ventilación, la mala postura y las rutas difíciles o desconocidas.',
        'Si tienes sueño, detente y duerme **20 a 30 minutos**. En viajes largos descansa 20 a 30 minutos **cada 2 horas o 200 km**, como máximo.'
      ]
    }
  ],

  alcohol: [
    {
      titulo: 'Tabla de suspensión de licencia por alcohol',
      paginas: '50-51, 142',
      puntos: [
        '**Bajo la influencia (0,31 a 0,79)**: sin daños ni lesiones, primera vez, **3 meses**; con lesiones gravísimas o muerte, **3 a 5 años**; reincidencia, **4 a 6 años**.',
        '**Ebriedad (0,8 o más)**, sin daños, con daños materiales o lesiones leves: **2 años** la primera vez, **5 años** la segunda y **cancelación** la tercera.',
        '**Ebriedad con lesiones gravísimas o muerte**: **inhabilidad de por vida**, desde la primera vez.',
        '**Ley Tolerancia Cero** (2012): bajó los niveles permitidos. **Ley Emilia** (2014): cárcel efectiva de al menos un año si causas lesiones gravísimas o la muerte en estado de ebriedad.',
        'Se considera más grave si hay reincidencia, si conducías con la licencia cancelada o inhabilitada, o si transportabas pasajeros o carga por trabajo.'
      ]
    },
    {
      titulo: 'Efectos del alcohol en el cuerpo',
      paginas: '51',
      puntos: [
        'El **cerebro** es el órgano más afectado. Con solo **0,1 g/l** ya cambia la conducta: bajan las inhibiciones y sube la confianza.',
        'Primero se dañan la atención, la **visión periférica**, el tiempo de reacción y la capacidad de decidir. La torpeza física viene **después**, por eso crees que estás bien.',
        'En dosis mayores aparece la **visión doble** y cuesta enfocar.',
        'La única tasa segura para conducir es **cero**.'
      ]
    },
    {
      titulo: 'Qué hace variar la alcoholemia',
      paginas: '52-53',
      puntos: [
        'El alcohol se detecta en la sangre a los **5 minutos** y alcanza su máximo, en promedio, a la **hora** de haber bebido.',
        'Una persona sana de 70 kg elimina entre **0,10 y 0,15 g/l por hora**. Nada acelera ese ritmo: ni café, ni dulces, ni ducha fría, ni ejercicio.',
        'Dormir pocas horas **no garantiza** haber eliminado todo: puedes seguir con alcohol a la mañana siguiente.',
        'La alcoholemia es mayor con **menos peso corporal**, al beber **rápido** y con el **estómago vacío**. A igual peso y cantidad, suele ser más alta en mujeres.',
        'Las **bebidas con gas** aumentan la absorción del alcohol.',
        'Los menores de 18 y los mayores de 65 años sienten más sus efectos, y es más peligroso en conductores principiantes.',
        'Se mide con una muestra de sangre (**alcoholemia**) o con la prueba respiratoria de Carabineros.'
      ]
    },
    {
      titulo: 'Drogas: qué hace cada una',
      paginas: '53-55',
      puntos: [
        '**Marihuana** (depresor y alucinógeno, no estimulante): altera la percepción de tiempo, espacio y velocidad, **aumenta el tiempo de reacción** y da mucho sueño.',
        '**Cocaína** (estimulante): conducta competitiva, agresiva e impulsiva, y sobreestimación de las propias capacidades.',
        '**Éxtasis**: sensibilidad a la luz, destellos en los bordes de la visión, visión borrosa, ansiedad o pánico, y luego agotamiento.',
        '**Pasta base**: efecto en segundos y por pocos minutos. Tiene cuatro etapas: **euforia**, **disforia** (angustia), **consumo ininterrumpido** y **sicosis con alucinaciones**.',
        'Todas dificultan la atención, el cálculo de distancias y la percepción del entorno.',
        'Esperar a que "se pase el efecto" **no garantiza** que puedas volver a conducir con seguridad.'
      ]
    }
  ],

  velocidad: [
    {
      titulo: 'Cuándo es obligatorio reducir la velocidad',
      paginas: '96-97',
      puntos: [
        'Fuera de un **colegio**, en horas de entrada y salida: máximo **30 km/h**.',
        'En una **zona de tránsito calmado**: lo que indiquen las señales (40, 30 o 20 km/h).',
        'En zonas muy pobladas, con mala visibilidad, al acercarte a una **curva** o a la **cima** de una cuesta, y en caminos angostos o sinuosos.',
        'Con riesgo de encandilamiento o pavimento resbaladizo.',
        'Al acercarte a un bus o a un **transporte escolar** detenido; ante el escolar debes detenerte si es necesario.',
        'Cerca de niños, plazas y juegos infantiles, animales en la vía, trabajos o siniestros.'
      ]
    },
    {
      titulo: 'Calcular la distancia de reacción y de seguimiento',
      paginas: '23-24, 87-89',
      puntos: [
        'Truco del libro: multiplica por **3** la primera cifra de la velocidad. A 50 km/h: 5 × 3 = **15 m**. A 90 km/h: 9 × 3 = **27 m**. Desde 100 km/h usa las dos primeras cifras: a 110 km/h, 11 × 3 = **33 m**.',
        'La distancia de frenado se multiplica por **4** al doble de velocidad y por **9** al triple.',
        'Depende de la velocidad, la calzada, la pendiente, los frenos, los neumáticos y tu forma de frenar.',
        'Otra regla para carretera: deja tantos **metros como km/h** marca el velocímetro (80 km/h, 80 m). En ciudad puede ser la mitad.',
        'Por ley debes dejar espacio suficiente para que otro vehículo pueda adelantarte e **ingresar sin peligro** delante de ti. La excepción es un cortejo fúnebre.',
        'Detenido en un semáforo, la distancia es buena si alcanzas a ver los **neumáticos traseros** del auto de adelante.'
      ]
    },
    {
      titulo: 'Física de la conducción',
      paginas: '23-25',
      puntos: [
        'Al doble de velocidad, la **energía** del movimiento se multiplica por **4**.',
        'En una curva el vehículo tiende a seguir **recto** por la inercia. La fuerza que te saca depende de la **velocidad** y de lo **cerrada** que sea la curva.',
        'Frena **antes** de la curva, no dentro de ella, y acelera suavemente a la salida.',
        'Hojas, agua o combustible derramado reducen el roce. En **ripio** la distancia de frenado es mucho mayor que en asfalto.',
        'Carga pesada atrás: el auto gira **más** de lo esperado y puede trompearse. Peso adelante: tiende a girar **menos**.',
        '**Tracción delantera** que patina: deja de acelerar y retoma la trayectoria. **Tracción trasera** que colea: el libro indica seguir acelerando y girar hacia la trayectoria.'
      ]
    },
    {
      titulo: 'La velocidad engaña',
      paginas: '8, 43, 96, 100',
      puntos: [
        'Tras un rato en autopista te acostumbras: ir a 80 km/h puede parecer 50. Confía en el **velocímetro**, no en la sensación.',
        'Subir de **60 a 80 km/h** ahorra solo **2 minutos y 30 segundos** cada 10 km.',
        'Si un vehículo sube de 30 a 50 km/h, la probabilidad de que un peatón atropellado muera se multiplica por **8**.',
        'A **30 km/h** o menos, el peatón tiene **90%** de posibilidades de sobrevivir; a **45 km/h** o más, menos del **50%**; a **65 km/h** lo más probable es que muera.'
      ]
    }
  ],

  seguridad: [
    {
      titulo: 'Seguridad activa y pasiva',
      paginas: '26',
      puntos: [
        '**Activa**: ayuda a **evitar** el siniestro. Neumáticos, frenos y luces.',
        '**Pasiva**: **reduce las consecuencias** cuando ocurre. Cinturón, airbag y apoyacabezas.'
      ]
    },
    {
      titulo: 'Usar bien el cinturón',
      paginas: '26-29',
      puntos: [
        'La banda del pecho pasa sobre la **clavícula**, a medio camino entre hombro y cuello. La banda inferior va sobre los huesos de la **cadera**, también en el **embarazo**.',
        'Debe ir ceñido, sin torceduras ni holgura, y **nunca** dos personas con un mismo cinturón.',
        'En asientos traseros es obligatorio en vehículos **del año 2002 en adelante**.',
        '**Efecto submarino**: deslizarse por debajo de la banda abdominal al chocar. Se evita con el asiento poco reclinado, el cinturón tenso y sin cojines, toallas ni ropa voluminosa.',
        'Chocar sin cinturón a **50 km/h** equivale a caer de un **4º piso**; a **70 km/h**, de un **7º**; a **90 km/h**, del piso **11**.',
        'Sin cinturón se **duplica** la probabilidad de morir. Salir eyectado aumenta en **300%** la de fallecer y en **1.300%** la de una lesión medular.',
        'Después de un choque el cinturón puede quedar dañado: revísalo y cámbialo.'
      ]
    },
    {
      titulo: 'Airbag y apoyacabezas en detalle',
      paginas: '30-31',
      puntos: [
        'El airbag se infla en milésimas de segundo, a hasta **300 km/h**. Sin cinturón, el golpe de la bolsa puede lesionarte gravemente.',
        'Cinturón y airbag frontal juntos reducen hasta un **20%** la probabilidad de lesiones mortales.',
        'Si se enciende el **testigo del airbag**, hazlo revisar pronto.',
        'El borde superior del apoyacabezas va entre la **altura de los ojos** y el **límite superior de la cabeza**, y a no más de **4 cm** de ella.',
        'Previene el **efecto latigazo**, que puede causar un esguince cervical o daños irreversibles.'
      ]
    },
    {
      titulo: 'Elegir e instalar la silla infantil',
      paginas: '73-75',
      puntos: [
        'Se usa desde el **primer viaje** del recién nacido hasta que el cinturón le quede bien.',
        'A **contramarcha** (mirando hacia atrás) el mayor tiempo posible: como mínimo hasta los **2 años**.',
        'Puede fijarse con **ISOFIX, LATCH o cinturón**. Bien instalados, cualquiera de los tres es seguro; no hace falta usar dos a la vez, salvo que lo pida el fabricante.',
        'La silla debe estar **acreditada en Chile**: lleva una etiqueta **amarilla con letras negras**.',
        'El cinturón ya le queda bien a un niño si apoya toda la espalda, la banda cruza la mitad del hombro y el pecho, la banda inferior va sobre los muslos y los pies llegan al piso.',
        'En el asiento delantero solo se permite en **cabina simple** y con el **airbag desactivado**.',
        'La obligación del SRI rige para vehículos **particulares**; se exceptúan el transporte público y el escolar.',
        'Activa el **seguro para niños** de las puertas traseras.'
      ]
    }
  ],

  vulnerables: [
    {
      titulo: 'Peatones: cómo anticiparte',
      paginas: '68-70',
      puntos: [
        'Los atropellos son cerca del **15%** de los siniestros, pero concentran alrededor del **28%** de las personas fallecidas.',
        'Si un vehículo se detuvo antes de un paso de cebra en la pista de al lado, **frena**: probablemente alguien está cruzando.',
        'Muchos peatones van con audífonos o mirando el celular y pueden bajar a la calzada sin ver.',
        'Ante personas **ebrias**, reduce la velocidad y dales la preferencia.',
        'Algunas discapacidades **no se ven**: no supongas que la persona te oye o te vio.',
        'Una **persona mayor** puede tardar unos **4 segundos más** en cruzar una calle de 16 m, y podría devolverse o detenerse a mitad de camino.',
        'Con conductores mayores, dales tiempo y no los presiones.'
      ]
    },
    {
      titulo: 'Niñas y niños en la vía',
      paginas: '70',
      puntos: [
        'Su vista no termina de desarrollarse hasta los **15 años**: tienen un campo visual limitado y ven una cosa a la vez.',
        'Actúan por impulso, todo es juego, y les cuesta juzgar distancia y velocidad.',
        'Recién entre los **9 y 12 años** empiezan a actuar con seguridad en el tránsito.',
        'Prepárate para detenerte cerca de colegios, áreas residenciales, transporte escolar detenido y carros de helados o golosinas.'
      ]
    },
    {
      titulo: 'Ciclistas en detalle',
      paginas: '71-72',
      puntos: [
        'También son **ciclos** los scooters y otros similares: son vehículos y cumplen las normas de tránsito.',
        'El **casco** reduce hasta **tres veces** la probabilidad de lesiones en la cabeza.',
        'No adelantes a un ciclista **antes de un cruce ni en él**, menos si vas a virar a la derecha: espera a que pase.',
        'Con **viento fuerte** o en **subida** pueden tambalearse: deja más espacio. No uses la bocina cerca de ellos.',
        'Señales con el brazo: **izquierdo extendido**, vira a la izquierda; **izquierdo en ángulo hacia arriba** o **derecho extendido**, vira a la derecha; **izquierdo hacia abajo**, frena o se detiene.',
        'Pueden usar el **paso peatonal** para cruzar, y no tienen espejos.'
      ]
    },
    {
      titulo: 'Motos, caballos y carretas',
      paginas: '70-71',
      puntos: [
        'Las motos chocan mucho en **intersecciones**: mira dos veces antes de cruzar o virar.',
        'Los **triciclos motorizados** de carga van lento y casi nunca tienen carrocería.',
        'Con **caballos o carretas**: reduce, no uses bocina ni luces, no aceleres el motor, y espera a que no vengan vehículos de frente para adelantar.',
        'En zonas rurales, atención a los jinetes sobre todo en las **curvas a la derecha**.'
      ]
    }
  ],

  circulacion: [
    {
      titulo: 'Señales de Carabineros',
      paginas: '77',
      puntos: [
        'De **frente o de espalda** a ti: **detente**.',
        'De **costado**: puedes **avanzar**.',
        'Con el **brazo en alto**: advertencia. Los detenidos se preparan para avanzar y los que tenían vía libre deben detenerse.',
        'Fiscalizan las normas **Carabineros**, **inspectores fiscales** e **inspectores municipales**.'
      ]
    },
    {
      titulo: 'Otras obligaciones de ceder el paso',
      paginas: '78, 84-85',
      puntos: [
        'Aun con luz verde, no avances si después del cruce no tienes al menos **10 metros** libres en tu pista.',
        'Al **virar** pierdes toda preferencia frente a vehículos y peatones.',
        'En zona rural, quien viene por el camino **secundario** cede a la vía **principal**.',
        'Cedes el paso al ponerte en marcha tras una detención, al entrar o salir de un inmueble o estacionamiento, y cuando un obstáculo te obliga a cambiar de pista.',
        'Ceder el paso es que el otro **no tenga que cambiar ni su velocidad ni su trayectoria** por ti.',
        'Son vehículos de emergencia los de **Carabineros, PDI, Bomberos y ambulancias**. Si vas por una pista demarcada para ellos, abandónala apenas sea seguro.'
      ]
    },
    {
      titulo: 'Señalizar: luces, brazo y bocina',
      paginas: '85-87, 92',
      puntos: [
        'Señaliza un viraje con **30 metros** de anticipación como mínimo. En carretera a 100 km/h, unos **300 a 400 metros** antes.',
        'Secuencia: **espejo, señalización, maniobra**. Señalizar no te da preferencia.',
        'Con el brazo: **horizontal**, izquierda; **hacia arriba en ángulo recto**, derecha; **hacia abajo**, frenas o te detienes.',
        'Puedes pisar suavemente el freno para avisar con las **luces de freno** a quien viene detrás.',
        'La **bocina** solo sirve para prevenir un siniestro. Nunca en un **túnel** ni en su entrada o salida, ni cerca de ciclistas o animales.'
      ]
    },
    {
      titulo: 'Ubicación y cambio de pista',
      paginas: '89-91',
      puntos: [
        'Puedes usar la izquierda para adelantar, si la derecha está bloqueada, en ciudad con **3 o más pistas** por sentido o en calles de un solo sentido, y en autopistas.',
        'No cruces **dos pistas de una vez**: no puedes pasar a una pista para entrar de inmediato a una tercera.',
        'Junto a autos estacionados deja el **ancho de una puerta**.',
        'Si el eje no está demarcado, la calzada se divide en dos partes iguales y vas por la derecha.',
        'Detrás de un auto con **patente extranjera**, aumenta la distancia: puede frenar o virar de improviso.',
        'Un camión o bus puede necesitar más de una pista para virar: **detente** y espera a que termine.'
      ]
    },
    {
      titulo: 'Virajes paso a paso',
      paginas: '91-94',
      puntos: [
        '**Derecha**: acércate al borde derecho (o al separador de la ciclovía), revisa que no vengan ciclos y gira pegado a la cuneta.',
        '**Izquierda en doble sentido**: ubícate al costado derecho del eje. Si debes esperar, deja las **ruedas derechas**: si te chocan por atrás con las ruedas giradas, te lanzan a la pista contraria.',
        'Al terminar el viraje entras por la derecha del eje, o por la pista **izquierda** si la calle es de un solo sentido.',
        'Muchos siniestros al virar a la izquierda son **choques por atrás**. Si hay mala visibilidad, renuncia al viraje.',
        '**Viraje en U prohibido**: en intersecciones, pasos peatonales, a menos de **200 m** de curva, cima, cruce ferroviario, puente, túnel o viaducto, y donde la señal o la demarcación lo prohíba.',
        'En la **rotonda** señaliza a la derecha apenas pases la salida anterior a la tuya.'
      ]
    },
    {
      titulo: 'Pistas especiales',
      paginas: '95',
      puntos: [
        '**Solo buses**: no entres, salvo donde la línea es discontinua y lo necesites para virar.',
        '**Ciclovías**: ningún otro vehículo puede usarlas, aunque solo estén pintadas.',
        '**Reversibles**: cambian de sentido según el horario.',
        '**Vías exclusivas**: reservadas al transporte público en ciertas horas.',
        '**Pista de emergencia**: en bajadas fuertes, para vehículos que se quedan sin frenos.'
      ]
    },
    {
      titulo: 'Encuentros con vehículos de frente',
      paginas: '98-100',
      puntos: [
        'Dos vehículos que se acercan de frente suman sus velocidades.',
        'Mantente cerca del **borde derecho** y mira hacia allá, no al vehículo que viene.',
        'Si alguien viene **por tu lado**: frena con fuerza, avisa con luces y bocina y sal hacia la **derecha**. **Nunca** hacia la izquierda, porque el otro puede corregir.',
        'Si hay un **obstáculo** en la calzada, cede quien lo tiene en **su lado**, salvo que haya un banderero u otro control.',
        'En un camino estrecho: reduce con calma, arrímate a la derecha y no frenes con pánico.'
      ]
    },
    {
      titulo: 'Adelantar paso a paso',
      paginas: '100-103',
      puntos: [
        'Pregúntate qué ganas, cuánto espacio libre hay y qué distancia necesitas. A 90 km/h un adelantamiento puede tomar **8 segundos** y **200 m**.',
        'Antes: mira adelante, los espejos y **sobre el hombro**. Si alguien ya te está adelantando, espera. Luego señaliza.',
        'Detrás de un vehículo grande, deja **más distancia** para ver mejor.',
        'Durante: rápido pero **sin superar el límite**. Ante la duda, interrumpe la maniobra.',
        'Vuelve a la derecha cuando veas al vehículo adelantado en el **espejo interior** y parte de la calzada delante de él.',
        'Prohibido en puentes, viaductos, túneles y cruces ferroviarios, y desde **200 metros antes**; al llegar a una cima o curva; y en cruces y pasos peatonales sin semáforo.'
      ]
    },
    {
      titulo: 'Adelantar no es lo mismo que sobrepasar',
      paginas: '103, 162-164',
      puntos: [
        '**Adelantar**: pasas a otro usando el lado izquierdo del eje de la calzada.',
        '**Sobrepasar**: pasas a otro en el mismo sentido **sin cruzar el eje**.',
        'Por la **derecha** solo si el otro vira o va a virar a la izquierda, o en vía urbana con **3 o más pistas** en el mismo sentido.',
        'Nunca sobrepases por la **berma**.',
        'Ciclos y motos pueden pasar entre los autos **detenidos**, a velocidad moderada, hasta llegar a la línea de detención.'
      ]
    },
    {
      titulo: 'Cruces ferroviarios en detalle',
      paginas: '107',
      puntos: [
        'Detente **siempre**, apaga la radio, mira a ambos lados y escucha, aunque haya barreras o luces.',
        'Un tren a 100 km/h necesita entre **800 y 1.000 metros** para detenerse.',
        'Si ya empezaste a cruzar y se activa la señal, **no te detengas**.',
        'No cruces sin espacio al otro lado, no adelantes a menos de **200 m** ni estaciones a menos de **20 m**.',
        'Si el auto queda en panne sobre la vía: primero haz **salir a todos**, y muévelo solo si hay tiempo.'
      ]
    }
  ],

  senales: [
    {
      titulo: 'Más sobre demarcaciones y semáforos',
      paginas: '78-84',
      puntos: [
        '**Línea de detención adelantada**: marca el inicio de la **zona de espera especial** para ciclos y motos. No te detengas dentro de esa zona.',
        '**Zigzag** al borde de la calzada: anuncia que viene un paso de cebra.',
        'Borde de calzada **segmentado y más ancho**: pista de aceleración o desaceleración, ensanche o estacionamiento.',
        '**Flechas** en el pavimento: direcciones permitidas, o que debes abandonar esa pista.',
        '**X roja** sobre una pista: cerrada. **Flecha**: abierta.',
        'En obras, modera la velocidad: puede haber trabajadores, ripio o maquinaria.'
      ]
    }
  ],

  estacionar: [
    {
      titulo: 'Distancias mínimas para estacionar',
      paginas: '104-106',
      puntos: [
        'Paralelo a la cuneta, a no más de **30 cm** de ella y a **60 cm** o más de otros vehículos.',
        '**3 metros**: puertas de iglesias, colegios, hoteles y salas de espectáculos, en horas de público.',
        '**5 metros**: grifo de incendios.',
        '**10 metros**: esquina; señales PARE, CEDA EL PASO o de advertencia de peligro; entrada de bomberos, posta u hospital.',
        '**15 metros**: entrada principal de recintos militares, policiales o de Gendarmería.',
        '**20 metros**: paradero de locomoción colectiva y cruce ferroviario a nivel.'
      ]
    },
    {
      titulo: 'Dónde no puedes ni detenerte',
      paginas: '104',
      puntos: [
        'En aceras, pasos peatonales, ciclovías y dentro de un cruce.',
        'En doble fila, junto a bandejones, refugios o platabandas.',
        'Al costado o frente a una excavación u obstrucción de la calzada.',
        'En puentes, túneles, estructuras elevadas y pasos bajo o sobre nivel.',
        'En la calzada o berma de caminos con **2 o más pistas** por sentido.'
      ]
    },
    {
      titulo: 'Al estacionar',
      paginas: '104-106, 112',
      puntos: [
        'Apaga el motor, deja una marcha puesta y el freno de mano, saca la llave y cierra.',
        'Mira hacia atrás **antes de abrir la puerta**. Nunca dejes niños ni animales adentro.',
        'En vías rurales, todo el vehículo debe quedar **sobre la berma**.',
        'De noche sin alumbrado, deja encendidas las **luces de estacionamiento**.',
        'Donde está prohibido **estacionar** puedes detenerte solo el tiempo mínimo para tomar o dejar pasajeros, salvo que también esté prohibido detenerse.',
        'En un lugar **reservado** puedes detenerte si te quedas en el auto para moverlo.',
        'El **chaleco** de alta visibilidad es **amarillo**, con bandas retrorreflectantes de al menos **50 mm**.'
      ]
    },
    {
      titulo: 'Retroceder',
      paginas: '106-107',
      puntos: [
        'Solo para **mantener la libre circulación**, **incorporarte** a ella o **estacionar**.',
        'Nunca en un **cruce**, aunque hayas pasado la línea de detención, salvo que lo ordene Carabineros.',
        'Hazlo lento, revisa que no haya niños detrás y no te fíes solo de los espejos.'
      ]
    }
  ],

  adversas: [
    {
      titulo: 'Uso correcto de las luces',
      paginas: '109-113',
      puntos: [
        'Obligatorias desde **media hora después** de la puesta de sol hasta **media hora antes** de su salida, y siempre que falte visibilidad.',
        '**Bajas** en vías urbanas y **altas** en caminos rurales. En vías **interurbanas**, encendidas siempre, incluso de día.',
        'Nunca circules solo con **luces de estacionamiento**.',
        'Baja las luces al cruzarte con cualquier vehículo, **también ciclistas**, y al acercarte por detrás a otro. Con peatones no es necesario.',
        'Con buses y camiones bájalas **antes**: van más altos y sus espejos son más grandes.',
        'Cuando **te adelantan**, mantén las altas hasta que el otro vehículo aparezca a tu izquierda; luego bájalas.',
        'La luz **baja** debe permitir ver obstáculos a **50 m** y la **alta** a **150 m**.',
        'A un peatón con ropa oscura lo ves a **25 m** con luces bajas; con ropa clara a **60 m**; con reflectante a **125 m**. Con luces altas: **150, 300 y 450 m**.'
      ]
    },
    {
      titulo: 'Reconocer vehículos por sus luces',
      paginas: '112-113',
      puntos: [
        'Hacia adelante las luces son **blancas o amarillas**; hacia atrás, **rojas**. Excepciones: **retroceso** (blanca) y **viraje** (roja o ámbar).',
        '**Camiones y buses**: luces amarillas arriba adelante y rojas arriba atrás, que marcan su ancho y alto.',
        '**Moto o bicicleta**: un solo foco adelante y luz roja fija atrás.',
        '**Tracción animal**: un farol a cada costado, blanco hacia adelante y rojo hacia atrás.',
        'Las **huinchas retrorreflectantes** identifican a los vehículos de carga grandes y al transporte escolar.'
      ]
    },
    {
      titulo: 'Conducir con carga',
      paginas: '113-114',
      puntos: [
        'Acelera más lento, necesita más distancia para frenar y adelantar, y se ladea más en las curvas.',
        'Peso **atrás**: volante más liviano, gira más de lo esperado y los focos se desajustan. Peso **adelante**: gira menos.',
        'Amarra bien la carga, no sobrecargues la parrilla y no tapes la visión del espejo.',
        'No lleves objetos duros o pesados en la **bandeja trasera**: en una frenada son proyectiles.',
        'Revisa si los neumáticos necesitan más presión según el manual.'
      ]
    },
    {
      titulo: 'Conducir con remolque',
      paginas: '114-115',
      puntos: [
        'Con capacidad de carga sobre **750 kg**, el remolque debe tener **frenos**, incluido uno automático por si se corta el enganche.',
        'Usa **espejos extra** o prolongadores si el remolque es más ancho que el auto.',
        'Poca presión sobre la bola: el auto **serpentea** y el remolque puede volcar. Demasiada: se hunde atrás y tus luces encandilan.',
        'Si empieza a **zigzaguear**, suelta el acelerador **lentamente**.',
        'Antes de partir revisa enganche, luces, frenos, rueda de apoyo y freno de estacionamiento suelto.'
      ]
    },
    {
      titulo: 'Autopista en detalle',
      paginas: '116-118, 120',
      puntos: [
        'Quienes ya circulan tienen la **prioridad**. Si no hay un espacio seguro, detente en la pista de aceleración hasta que se produzca.',
        'Revisa antes combustible, aceite, agua y neumáticos. No entres si tu auto no alcanza una velocidad segura.',
        'Circula por la **derecha** y sobrepasa por la izquierda. Nunca uses la berma para avanzar.',
        'La salida se anuncia con balizas a **300, 200 y 100 m**. Mira el velocímetro: muchas salidas terminan en una curva cerrada.',
        '**Panne en la berma**: lo más lejos posible de la calzada, luces de emergencia, todos bajan por la **puerta derecha** y esperan lejos del tráfico. Pide ayuda por teléfono o poste **SOS**.',
        '**Panne en plena calzada**: enciende las luces de emergencia. Si te quedas en el auto, con el **cinturón puesto**. **No** pongas triángulos en la calzada ni intentes reparar.'
      ]
    },
    {
      titulo: 'Túneles en detalle',
      paginas: '118-119',
      puntos: [
        'Enciende las luces **antes** de entrar, quítate los lentes de sol, cierra las ventanas y lleva combustible suficiente.',
        'En un taco: luces de emergencia y distancia. Si estás detenido, **apaga el motor**.',
        '**Panne**: si no puedes sacarlo, arrímate a la derecha, apaga el motor y espera adentro con el cinturón puesto. Pide ayuda por el **teléfono SOS**: indica dónde estás, el celular no.',
        '**Incendio**: sal del túnel si puedes. Si no, a la derecha, motor apagado, **abandona el auto** y usa un extintor. Si no se apaga, pide ayuda.'
      ]
    },
    {
      titulo: 'Lluvia y calzada inundada',
      paginas: '120-122',
      puntos: [
        'Con lluvia la distancia de frenado es **al menos el doble**.',
        'El hidroplaneo se previene **bajando la velocidad** y con neumáticos en buen estado.',
        'Si patinas al frenar sin ABS, **suelta el freno** para recuperar adherencia.',
        'Evita los charcos y no mojes a peatones ni ciclistas.',
        'Tramo inundado: en **primera**, lento y constante. Al salir, prueba los frenos y **sécalos** pisando suavemente.',
        'Para desempañar: calefacción y ventilación al parabrisas, y desempañador trasero.'
      ]
    },
    {
      titulo: 'Nieve y hielo en detalle',
      paginas: '122-124',
      puntos: [
        'Cadenas al menos en las **ruedas motrices**. Movimientos muy suaves y sin adelantar.',
        'En **subida**: lento, constante y en la marcha **más alta** posible. En **bajada**: marcha **baja** y freno motor.',
        'Entra a las curvas a una velocidad que no te obligue a frenar dentro de ellas.',
        'Sigue las huellas de otros vehículos y no uses luces altas si está nevando.',
        'Con **hielo** la distancia de frenado puede ser hasta **10 veces** mayor.',
        'Se congelan primero los tramos con **sombra** y los **puentes**. Si la dirección se siente muy liviana, hay hielo. Al atardecer, la nieve más **brillante** es la más dura.',
        'Agrega **anticongelante** al agua del limpiaparabrisas.'
      ]
    },
    {
      titulo: 'Niebla y viento en detalle',
      paginas: '125',
      puntos: [
        'Debes poder detenerte dentro de la **zona que alcanzas a ver**. Guíate por las demarcaciones.',
        'Los neblineros **traseros** solo con niebla espesa, porque encandilan.',
        'Evita detenerte en la calzada: no te verán.',
        '**Viento lateral**: baja la velocidad, sujeta firme el volante y corrige **contra el viento**. Deja más espacio a motos y bicicletas.'
      ]
    }
  ],

  vehiculo: [
    {
      titulo: 'Tablero e indicadores',
      paginas: '11, 13',
      puntos: [
        '**Tacómetro**: revoluciones del motor. **Velocímetro**: velocidad. **Odómetro**: distancia recorrida, total o parcial.',
        'Combustible: **E** (empty) vacío, **F** (full) lleno. Temperatura: **C** (cold) frío, **H** (hot) caliente.'
      ]
    },
    {
      titulo: 'Motor, aceite y refrigeración',
      paginas: '12-13',
      puntos: [
        '**Lubricación**: el aceite reduce el desgaste. Si se enciende la **presión de aceite**, detén el motor de inmediato y no lo enciendas hasta repararlo.',
        '**Refrigeración**: el líquido es agua destilada con anticongelante. Si sube la temperatura, detente: puede faltar líquido, o estar rota la correa de la bomba o el ventilador.',
        'Con temperaturas **bajo cero** necesitas suficiente anticongelante.'
      ]
    },
    {
      titulo: 'Sistema eléctrico',
      paginas: '12',
      puntos: [
        'El **alternador** produce la energía y la **batería** la almacena. Si la correa está floja, la batería se carga menos.',
        'Si el motor no parte, lo más probable es la batería descargada o desconectada.',
        'Si un accesorio deja de funcionar, revisa primero el **fusible**.',
        'Si el intermitente destella **más rápido** de lo normal, probablemente hay una **ampolleta quemada**.',
        'El ácido de la batería es **corrosivo**.'
      ]
    },
    {
      titulo: 'Combustible y escape',
      paginas: '13-14',
      puntos: [
        'Al cargar: **motor apagado**, sin fumar, sin hablar por celular y sin respirar los vapores. Usa el octanaje que indica el fabricante.',
        'Si sientes un fuerte olor a gasolina, detente: hay riesgo de **incendio**.',
        'El **monóxido de carbono** es venenoso y **no tiene olor ni color**. Primeros síntomas: **dolor de cabeza y vómitos**. Sal a respirar aire fresco.',
        'Puede entrar al auto por un escape roto o por conducir con el **portamaletas abierto**. Un ruido fuerte en el tubo suele ser el silenciador roto.'
      ]
    },
    {
      titulo: 'Transmisión, dirección y suspensión',
      paginas: '14-16',
      puntos: [
        'El **embrague** conecta o corta la fuerza del motor hacia las ruedas. Llevarlo pisado más de lo necesario te quita control.',
        'La dirección se **desalinea** con sobrecargas, golpes contra la solera y hoyos. Señales: volante pesado, chirrido al doblar o el auto se va hacia un lado.',
        '**Amortiguadores malos**: se inclina mucho al frenar, se balancea, rebota, las luces oscilan de noche y los neumáticos se gastan disparejo. Aumentan la distancia de frenado y el ABS pierde efectividad.'
      ]
    },
    {
      titulo: 'Frenos: cómo funcionan y qué revisar',
      paginas: '16-17',
      puntos: [
        '**Freno de servicio** (pedal): hidráulico, actúa en las cuatro ruedas. Los autos modernos tienen **dos circuitos**, por si falla uno.',
        '**Freno de estacionamiento**: independiente, normalmente actúa en las ruedas traseras.',
        'El **servofreno** solo funciona con el motor **en marcha**: cuidado si te remolcan o el motor se apaga en una bajada.',
        'El **líquido de frenos** no se consume: si baja, hay una falla.',
        'Pedal que **baja** al mantenerlo presionado: posible fuga. Pedal **elástico**: aire en el sistema. Auto que se desvía: frenos desparejos.',
        'Prueba los frenos a baja velocidad después de lavar el auto, pasar por agua o tenerlo guardado mucho tiempo.'
      ]
    },
    {
      titulo: 'Frenada de emergencia, con y sin ABS',
      paginas: '17, 144-145',
      puntos: [
        '**Con ABS**: pisa a fondo y **mantén** la presión hasta el final. El pedal tiembla un poco: es normal. Conservas el control de la dirección.',
        '**Sin ABS**: pisa con fuerza y ve reduciendo la presión a medida que baja la velocidad. Si las ruedas se bloquean, **suelta un poco** hasta que vuelvan a girar.',
        'Con las ruedas bloqueadas no puedes dirigir el auto y frenas en más metros.',
        'Si el ABS falla, los frenos **siguen funcionando** como frenos comunes.'
      ]
    },
    {
      titulo: 'Si te quedas sin frenos',
      paginas: '146',
      puntos: [
        'Prueba en este orden: **1)** bombea el pedal varias veces; **2)** ve por la derecha y avisa con luces de emergencia o bocina; **3)** suelta el acelerador y baja las marchas **una a una**; **4)** usa el freno de mano **de forma suave y progresiva**; **5)** busca una **pista de emergencia**.',
        'Ante un peligro inminente, roza el auto contra el cerro, arbustos, la cuneta o la defensa caminera.',
        '**No apagues el motor**: perderías la dirección asistida.',
        'Si los frenos se recalentaron en una bajada, suelta el pedal para que se ventilen y frena con el motor.'
      ]
    },
    {
      titulo: 'Neumáticos en detalle',
      paginas: '18-19, 129',
      puntos: [
        'Surcos: se aconsejan al menos **3 mm** y nunca menos de **1,6 mm**.',
        'Cámbialos al menos cada **5 años**, aunque tengan poco uso. Revisa la presión cada **dos semanas** y antes de un viaje largo.',
        'Desgaste en el **centro**: exceso de aire. En los **bordes**: falta de aire. **Irregular**: alineación, amortiguadores o presión.',
        'Poca presión **adelante**: dirección pesada; si es en una sola rueda, el auto tira hacia ese lado.',
        'Vibraciones al circular: posible **desbalanceo**.',
        '**Repuesto**: con la presión más alta sugerida, y al usarlo respeta su velocidad máxima.',
        'Reventón **delantero**: volante firme y frena suave. Reventón **trasero**: gira el volante hacia el lado al que se va la cola. En ambos, detente lentamente al costado.'
      ]
    },
    {
      titulo: 'Luces y espejos',
      paginas: '20-21',
      puntos: [
        'Obligatorias **adelante**: dos focos con altas y bajas, dos de estacionamiento y dos de viraje. **Atrás**: estacionamiento, viraje, retroceso, rojas fijas, freno y patente, más una **tercera luz de freno** al centro.',
        'Para revisar las bajas, estaciona a **10 m** de una pared: la luz debe proyectarse **más abajo** que la altura de los focos.',
        'Las luces de **advertencia de peligro** son para averías o para avisar de un obstáculo, nunca para justificar un mal estacionamiento.',
        '**Neblineros**: solo con niebla o lluvia torrencial. Apágalos apenas mejore la visibilidad.',
        'Los espejos laterales **convexos** muestran los vehículos más lejos y pequeños de lo que están. Siempre quedan **puntos ciegos**.'
      ]
    },
    {
      titulo: 'Antes de partir',
      paginas: '22',
      puntos: [
        'Brazos **ligeramente flexionados** al tomar el volante, espejos ajustados y vidrios limpios.',
        'Lleva **dispositivos reflectantes, extintor, rueda de repuesto** y herramientas.',
        'Sin objetos sueltos en la cabina y con calzado que te permita controlar los pedales.',
        'Revisa los puntos ciegos antes de mover el auto.'
      ]
    },
    {
      titulo: 'Humo del escape',
      paginas: '147',
      puntos: [
        '**Negro**: mala combustión (filtro de aire, inyectores o exceso de combustible).',
        '**Azul**: el motor está quemando **aceite**.',
        '**Blanco** con el motor caliente: entra **refrigerante** al motor. En frío puede ser solo condensación.'
      ]
    },
    {
      titulo: 'Vehículos eléctricos e híbridos',
      paginas: '148',
      puntos: [
        'Deben llevar la **etiqueta** "Vehículo Eléctrico" o "Vehículo Híbrido".',
        'Antes de cada viaje revisa la **autonomía** y planifica dónde cargar.',
        'Lleva siempre el **cable de viaje**, salvo en híbridos sin recarga exterior, y no lo dejes donde lo puedan pisar.',
        'Si necesitas grúa, sigue el procedimiento de tu modelo.'
      ]
    }
  ],

  siniestros: [
    {
      titulo: 'Primeros auxilios: XABCDE',
      paginas: '137-138',
      puntos: [
        '**X · Hemorragias graves**: presión directa y firme con un paño limpio. Si es en un brazo o pierna y no se detiene, torniquete lo más arriba posible de la extremidad.',
        '**A · Abrir la vía aérea**: si no responde, maniobra **frente-mentón**.',
        '**B · Buena ventilación**: mira si el pecho se eleva. Si no respira y **tienes entrenamiento**, una ventilación cada **6 segundos**.',
        '**C · Circulación**: piel pálida, sudorosa y fría es señal de alerta. Controla las hemorragias pequeñas.',
        '**D · Déficit de conciencia**: **A**lerta, responde a la **V**oz, responde al **D**olor o **I**nconsciente.',
        '**E · Exposición**: busca lesiones ocultas. Sin entrenamiento no le quites la ropa; abrígalo.',
        'No dejes sola a la víctima, salvo para pedir ayuda.'
      ],
      nota: 'Esto resume lo que pide el libro para el examen; no reemplaza un curso de primeros auxilios. En una emergencia real, llama al 131 y sigue sus indicaciones.'
    },
    {
      titulo: 'Autos eléctricos y cargas peligrosas',
      paginas: '136, 138',
      puntos: [
        'Identifica si hay vehículos eléctricos o híbridos por la **calcomanía** de la luneta. No los manipules sin capacitación ni toques los cables **naranjos**.',
        'En vehículos a combustión, apaga el motor. Nadie debe fumar.',
        'Con un camión de **carga peligrosa**: mantén distancia y ubícate donde el viento **no sople desde el camión hacia ti**. No enciendas fuego.',
        'Anota qué material indica el rótulo antes de llamar a emergencias.'
      ]
    },
    {
      titulo: 'Qué dice la ley',
      paginas: '136',
      puntos: [
        'Con culpa o sin ella, si hay lesionados o fallecidos debes **detenerte, prestar ayuda y dar cuenta** a la autoridad.',
        'Fugarte es delito: arriesgas **inhabilidad de por vida** para conducir y cárcel efectiva de **al menos un año**.',
        'Al llamar, indica el lugar exacto y cuántos vehículos y víctimas hay.'
      ],
      nota: 'El libro no usa la sigla P·A·S: enseña estas tres obligaciones y la secuencia XABCDE. P·A·S sirve para recordar el orden general.'
    }
  ],

  sanciones: [
    {
      titulo: 'Más infracciones graves',
      paginas: '143-144',
      puntos: [
        'Conducir con una licencia de **otra clase**.',
        'Sobrepasar por la **berma**, o adelantar en un paso peatonal o cruce no regulado.',
        'No respetar las señales de tránsito, salvo PARE y luz roja, que son gravísimas.',
        'Estacionar o detenerte en un cruce, puente, túnel, cuesta o curva, o en caminos de 2 o más pistas por sentido.',
        'Virar en forma incorrecta, o no detenerte antes de una **línea férrea**.',
        'Dirección o frenos deficientes, o circular **sin luces** cuando corresponde.',
        'Circular con **restricción** ambiental, o sin la patente **grabada** en vidrios y espejos.'
      ]
    },
    {
      titulo: 'Más infracciones menos graves',
      paginas: '144-145',
      puntos: [
        'Conducir **marcha atrás** fuera de los casos permitidos.',
        'Usar mal las luces o llevar focos no permitidos.',
        'Dañar o alterar una **señal de tránsito**.',
        'Llevar carga o pasajeros que tapen tu visión o estorben los controles.',
        'No informar al registro los cambios importantes del vehículo.'
      ]
    },
    {
      titulo: 'Delitos que pueden llevar a la cárcel',
      paginas: '145',
      puntos: [
        'Conducir con licencia **falsa**, obtenida con fraude o **de otra persona**.',
        'Usar una **patente falsa**, adulterada o de otro vehículo.',
        'Presentar **certificados falsos** para obtener la licencia.',
        'Conducir en **estado de ebriedad** o bajo la influencia de drogas.'
      ]
    }
  ],

  eficiente: [
    {
      titulo: 'Antes de salir',
      paginas: '127-130',
      puntos: [
        'La conducción eficiente ahorra entre **10 y 15%** de combustible y baja el costo de mantención.',
        'Planifica la ruta, evita las horas de más tráfico y junta varios trámites en un viaje.',
        'Un **portaequipajes** o bulto en el techo puede subir el consumo más de **20%** en carretera.',
        '**5 PSI** menos de presión en los neumáticos: cerca de **3%** más de consumo.',
        'Filtro de **aire** sucio: hasta **1,5%** menos de rendimiento. Filtro de **combustible** malo: **0,5%** más de consumo.'
      ]
    },
    {
      titulo: 'Durante el viaje',
      paginas: '130-134',
      puntos: [
        'Enciende el motor **sin pisar el acelerador** y acelera de a poco.',
        'Usa la marcha **más alta** posible: a 70 km/h, mejor en 5ª que en 4ª.',
        'En caja **automática**, evita acelerar a fondo: el auto baja de marcha y gasta más.',
        'Para detenerte, suelta el acelerador **con la marcha puesta**: se corta la inyección de combustible. No pases a neutro.',
        'Si te detendrás más de **1 minuto**, apaga el motor. En un semáforo normal no conviene.',
        'A velocidades altas el rendimiento cae **10% o más**.',
        'En un adelantamiento o una emergencia, la **seguridad** va antes que el ahorro.'
      ]
    },
    {
      titulo: 'Tránsito y medio ambiente',
      paginas: '147-148',
      puntos: [
        '**Monóxido de carbono**: afecta al corazón y la circulación. **Dióxido de carbono**: efecto invernadero.',
        '**Hidrocarburos**: algunos son cancerígenos. **Óxidos nítricos**: irritan las vías respiratorias y acidifican el ambiente.',
        '**Plomo**: daña el sistema nervioso central. **Dióxido de azufre**: irrita las mucosas.',
        'Contaminas menos acelerando suave, dejando rodar el auto, sin motor en **ralentí**, sin sobrecarga y con el motor bien mantenido.'
      ]
    }
  ]
};

/** Temas del libro que no tenían capítulo propio en la app. */
export const CAPITULOS_EXTRA: Capitulo[] = [
  {
    id: 'convivencia',
    numero: 15,
    titulo: 'Siniestros y convivencia vial',
    bajada: 'Por qué no se llaman accidentes, qué dicen las cifras de Chile y qué es el Sistema Seguro.',
    datos: [
      { valor: '+90%', dato: 'De los siniestros tiene presente una falla humana' },
      { valor: '1.600', dato: 'Personas mueren al año en Chile en siniestros de tránsito (aprox.)' },
      { valor: '80 / 20', dato: '80% de los siniestros ocurre en zona urbana y 20% en zona rural' },
      { valor: 'Visión Cero', dato: 'Ninguna muerte o lesión grave en el tránsito es aceptable' }
    ],
    secciones: [
      {
        titulo: 'Siniestro, no accidente',
        paginas: '6-7',
        puntos: [
          'Un accidente es casual e impredecible. Un **siniestro de tránsito** tiene causas conocidas y en su mayoría **se puede evitar**.',
          'En el mundo mueren más de **3.000 personas al día** por esta causa.',
          'En Chile es la **primera** causa de muerte entre 1 y 14 años, y la **segunda** entre 15 y 29.',
          'Por cada persona fallecida, unas **100** cercanas sufren su pérdida.',
          'Tienen costos **materiales, humanos, administrativos y de salud**: cerca del **2% del PIB** del país.'
        ]
      },
      {
        titulo: 'Cifras de Chile',
        paginas: '8',
        puntos: [
          'Más de **82.000 siniestros** y unas **1.600 personas fallecidas** al año: entre **4 y 5 por día**. Unas **450** son atropelladas.',
          'La mayoría de los **siniestros** (80%) ocurre en zona **urbana**, sobre todo en los cruces. La mayoría de las **muertes** ocurre en vías **no urbanas**.',
          'Hay más riesgo en fines de semana, de noche y de madrugada, y con **poco** tránsito.',
          'Los jóvenes de **18 a 29 años** son cerca del **29%** de los conductores fallecidos, y cerca del **79%** son hombres.',
          'Factores más frecuentes: imprudencia del conductor, alcohol y desobedecer las señales.'
        ],
        nota: 'Son promedios de 5 años, hasta 2022, que publica el libro.'
      },
      {
        titulo: 'Sistema Seguro',
        paginas: '9',
        puntos: [
          'Es el enfoque de la política chilena desde **2017**, conocido como **Visión Cero**.',
          '**1.** Las personas cometemos errores.',
          '**2.** El cuerpo humano tiene un límite para soportar un impacto.',
          '**3.** La responsabilidad es **compartida** entre quienes diseñan, construyen, administran y usan las vías y los vehículos, y quienes atienden los siniestros.',
          '**4.** Todas las partes del sistema deben ser fuertes: si una falla, las otras siguen protegiendo.'
        ]
      },
      {
        titulo: 'Convivencia y educación vial',
        paginas: '33-35',
        puntos: [
          'La **educación vial** une tres cosas: **valores**, **normas** y **señales**. Su fin es la **seguridad vial**.',
          '**Principio de confianza**: puedes circular porque esperas que los demás respeten las normas. Cada infracción lo debilita.',
          'El **riesgo percibido** suele ser menor que el **riesgo real**.',
          'Principales factores de riesgo: alcohol y drogas, velocidad inadecuada (presente en **1 de cada 4** siniestros con víctimas), distracciones, y fatiga, sueño, fármacos o estrés.',
          'El **entorno vial** es un espacio de convivencia entre personas, no solo calles. Su mejor virtud es la **solidaridad**.'
        ]
      },
      {
        titulo: 'Claves para convivir',
        paginas: '35, 97',
        puntos: [
          '**Ver y ser visto**. No supongas que los demás ya te vieron.',
          'Conduce solo si estás en buenas condiciones físicas y mentales, y con el auto en buen estado.',
          'Adapta la velocidad al clima, al pavimento y al tránsito.',
          '**Conducir a la defensiva**: planificar, desconfiar, dejar distancia, frenar a tiempo y mirar primero para avanzar después.'
        ]
      }
    ]
  },
  {
    id: 'glosario',
    numero: 16,
    titulo: 'Glosario de la Ley de Tránsito',
    bajada: 'Los términos que el examen da por sabidos: calzada, berma, cuneta, detención, cruce regulado y más.',
    datos: [
      { valor: 'Calzada', dato: 'Parte de la vía para vehículos y animales' },
      { valor: 'Acera', dato: 'Parte de la vía para peatones' },
      { valor: 'Berma', dato: 'Faja lateral junto a la calzada de un camino' }
    ],
    secciones: [
      {
        titulo: 'Partes de la vía',
        paginas: '162-165',
        puntos: [
          '**Vía**: calle, camino u otro lugar destinado al tránsito. **Calle o avenida**: vía urbana. **Camino**: vía rural.',
          '**Calzada**: parte para vehículos y animales. **Acera**: parte para peatones.',
          '**Berma**: faja lateral, pavimentada o no, junto a la calzada de un camino.',
          '**Cuneta**: en calles, el ángulo entre la calzada y la acera; en caminos, el foso lateral poco profundo.',
          '**Platabanda**: espacio de la acera para áreas verdes, postes, señales y mobiliario.',
          '**Pista de circulación**: faja, pintada o imaginaria, para una fila de vehículos.',
          '**Eje de calzada**: línea, pintada o imaginaria, que separa los sentidos de tránsito.',
          '**Ciclovía**: espacio exclusivo para ciclos.'
        ]
      },
      {
        titulo: 'Cruces y detención',
        paginas: '162-165',
        puntos: [
          '**Cruce**: unión de una calle o camino con otros, aunque no los atraviese. **Intersección**: área común de las calzadas que se cruzan.',
          '**Cruce regulado**: con semáforo funcionando normalmente (**no intermitente**) o con Carabineros dirigiendo.',
          '**Esquina**: vértice donde se juntan las líneas de edificación.',
          '**Línea de detención**: si no está pintada, se ubica al menos **1 metro antes** del paso peatonal o cruce regulado; en otros cruces, justo antes de la intersección.',
          '**Paso para peatones**: en cruces regulados sin pintar, es la prolongación imaginaria de las aceras.',
          '**Derecho preferente de paso**: prerrogativa para seguir la marcha.'
        ]
      },
      {
        titulo: 'Maniobras',
        paginas: '162-164',
        puntos: [
          '**Detención**: parar por una señal u orden, o brevemente para **tomar o dejar pasajeros**.',
          '**Estacionar**: parar por **más tiempo** que el necesario para eso, con o sin el conductor adentro.',
          '**Adelantar**: pasar usando el lado izquierdo del eje. **Sobrepasar**: pasar sin cruzar el eje.'
        ]
      },
      {
        titulo: 'Vehículos y zonas',
        paginas: '162-165',
        puntos: [
          '**Ciclo**: vehículo no motorizado. Incluye los de motor eléctrico auxiliar de hasta **250 watts** que se corta a los **25 km/h**.',
          '**Vehículo de emergencia**: Carabineros, PDI, Bomberos y ambulancias autorizadas.',
          '**Transporte escolar**: construido para más de **7 personas** sentadas.',
          '**Triciclo motorizado de carga**: lleva hasta **300 kg**.',
          '**Zona de tránsito calmado**: vías urbanas con máximas de **40, 30 o 20 km/h**.',
          '**Zona urbana**: sus límites los fija y señaliza la **municipalidad**. **Zona rural**: todo lo demás.',
          '**Zona de espera especial**: área delante de los autos, en un semáforo, para ciclos y motos.'
        ]
      }
    ]
  }
];
