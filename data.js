const S=(id,t,b,temas)=>({id,t,b,temas});
const SECCIONES=[
S('primeros-dias','Primeros días','Lo que hay que saber para no morir en la primera hora.',['Crear personaje','Interfaz y controles','Primera hora tras aparecer','Comida y agua','Salud y estados del personaje','Dormir y cansancio']),
S('skills','Skills, profesiones y rasgos','Qué subir, qué elegir y qué evitar al crear personaje.',['Cómo funciona la experiencia','Profesiones','Rasgos positivos y negativos','Builds para principiantes','Libros de skills']),
S('combate','Combate, armas y zombis','Pelear, huir y esconderse.',['Cuerpo a cuerpo','Armas de fuego','Tipos de zombis','Ruido y sigilo','Huir y esconderse','Heridas e infección']),
S('bases','Bases, construcción y electricidad','Elegir, fortificar y mantener un refugio.',['Elegir una base','Construcción','Barricadas y defensa','Generador y electricidad','Agua','Calefacción y neveras']),
S('comida','Comida, cocina y cultivos','Dejar de depender del saqueo.',['Cocina','Conservas','Cultivos','Pesca y caza','Trampas']),
S('animales','Animales','Ganadería y fauna, novedad de la Build 42.',['Ganadería','Fauna salvaje','Cuidado de animales']),
S('medicina','Medicina y salud','Tratar heridas y enfermedades.',['Primeros auxilios','Enfermedades','Medicamentos']),
S('oficios','Oficios y fabricación','Carpintería, metal, mecánica y costura.',['Carpintería','Herrería y metalurgia','Mecánica','Costura']),
S('vehiculos','Vehículos','Encontrarlos, arrancarlos y mantenerlos.',['Arrancar un coche','Gasolina','Reparación','Maletero y carga']),
S('mapa','Mapa y lugares','Dónde buscar y por dónde moverse.',['Ciudades principales','Zonas de botín','Rutas','Sótanos']),
S('ajustes','Ajustes, guardado y mods','Sandbox, dificultad y Mod Manager.',['Ajustes Sandbox','Dificultad','Partidas guardadas','Mods'])
];
const RUTA=[
{t:'Día 1',steps:[
{id:'d1a',t:'Crear personaje y elegir ajustes',s:'primeros-dias'},
{id:'d1b',t:'Orientarse y asegurar el lugar donde apareces',s:'primeros-dias'},
{id:'d1c',t:'Conseguir comida y agua',s:'comida'},
{id:'d1d',t:'Pasar la primera noche',s:'primeros-dias'}]},
{t:'Primera semana',steps:[
{id:'s1a',t:'Montar una rutina diaria',s:'primeros-dias'},
{id:'s1b',t:'Saquear con método',s:'mapa'},
{id:'s1c',t:'Reglas básicas de combate y huida',s:'combate'},
{id:'s1d',t:'Decidir dónde está tu base',s:'bases'}]},
{t:'Primer mes',steps:[
{id:'m1a',t:'Elegir qué skills subir primero',s:'skills'},
{id:'m1b',t:'Fortificar la base',s:'bases'},
{id:'m1c',t:'Electricidad y agua',s:'bases'},
{id:'m1d',t:'Plan de comida a largo plazo',s:'comida'}]}
];
