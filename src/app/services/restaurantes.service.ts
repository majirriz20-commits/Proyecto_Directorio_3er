import { Injectable, signal } from '@angular/core';
import { Restaurante, Resena } from '../models/restaurant.model';

@Injectable({ providedIn: 'root' })
export class RestaurantesService {
  private _restaurantes = signal<Restaurante[]>([
    {
      id: 1,
      nombre: 'Quesadillas Luis El Cuñao',
      tipo: 'Quesadillas',
      precio: '$',
      distancia: '2 min caminando',
      horario: 'Lun-Sáb 8:00-16:00 | Dom: Cerrado',
      descripcion: 'Clásico frente a La Salle. Quesadillas legendarias para generaciones de lasallistas. Más de 30 años de tradición.',
      imagen: 'https://images.unsplash.com/photo-1618449840665-9ed506d73a34?w=400&q=80',
      lat: 21.1509, lng: -101.7119,
      resenas: [
        { id: 1, usuario: 'Ex-alumno ULSA', comentario: 'Llevo 10 años yendo aunque ya me gradué. Las quesadillas siguen igual de buenas.', calificacion: 5, fecha: '2025-05-10' }
      ]
    },
    {
      id: 2,
      nombre: 'La Chilakleta La Salle',
      tipo: 'Antojitos',
      precio: '$',
      distancia: '2 min caminando',
      horario: 'Lun-Dom 8:00-16:00',
      descripcion: 'Chilaquiles estilo fast food justo frente al campus. Rápido, económico y rendidor para antes de clase.',
      imagen: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80',
      lat: 21.1506, lng: -101.7112,
      resenas: [
        { id: 1, usuario: 'Diana I.', comentario: 'Los chilaquiles están muy buenos y el servicio es rapidísimo. Perfecto para la mañana.', calificacion: 4, fecha: '2025-06-01' }
      ]
    },
    {
      id: 3,
      nombre: 'TITIS Hamburguesas + Tacos',
      tipo: 'Hamburguesas / Tacos',
      precio: '$',
      distancia: '10 min caminando',
      horario: 'Lun-Dom 10:00-23:30',
      descripcion: 'Hamburguesas y tacos a la carta. Todo preparado al momento y muy limpio. Abierto todos los días hasta tarde.',
      imagen: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80',
      lat: 21.1511, lng: -101.7150,
      resenas: [
        { id: 1, usuario: 'Kevin T.', comentario: 'Buena comida y precio razonable. Lo mejor es que cierra tarde.', calificacion: 4, fecha: '2025-05-20' }
      ]
    },
    {
      id: 4,
      nombre: 'P. Pita Bread Kebabs',
      tipo: 'Árabe / Kebabs',
      precio: '$$',
      distancia: '3 min caminando',
      horario: 'Lun-Vie 12:00-21:15 | Sáb-Dom: Cerrado',
      descripcion: 'Kebabs y pita artesanal en el food court frente a La Salle. Ingredientes frescos y servicio muy atento.',
      imagen: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&q=80',
      lat: 21.1506, lng: -101.7116,
      resenas: [
        { id: 1, usuario: 'Pablo G.', comentario: 'El kebab más auténtico que he probado en León. La pita tiene textura perfecta.', calificacion: 5, fecha: '2025-06-04' }
      ]
    },
    {
      id: 5,
      nombre: 'La Antojancia',
      tipo: 'Antojitos Mexicanos',
      precio: '$$',
      distancia: '5 min caminando',
      horario: 'Lun-Vie 8:00-17:00 | Sáb-Dom 9:00-14:00',
      descripcion: 'Chilaquiles, waffles y brunch. Una de las mejores opciones de la zona con más de 700 reseñas positivas.',
      imagen: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80',
      lat: 21.1504, lng: -101.7106,
      resenas: [
        { id: 1, usuario: 'Fernanda L.', comentario: 'Los chilaquiles son los mejores que he probado. El brunch también está increíble.', calificacion: 5, fecha: '2025-06-02' }
      ]
    },
    {
      id: 6,
      nombre: 'Café Cortado (Alberto\'s Café)',
      tipo: 'Café',
      precio: '$$',
      distancia: '5 min caminando',
      horario: 'Lun-Vie 7:30-21:00 | Sáb 8:00-15:00 | Dom: Cerrado',
      descripcion: 'El mejor café de la zona universitaria. Ambiente tranquilo y limpio, ideal para estudiar o hacer tareas.',
      imagen: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&q=80',
      lat: 21.1501, lng: -101.7103,
      resenas: [
        { id: 1, usuario: 'Ana P.', comentario: 'El matcha frappe está delicioso y el ambiente es perfecto para estudiar.', calificacion: 5, fecha: '2025-06-03' }
      ]
    },
    {
      id: 7,
      nombre: 'Ola Pizza',
      tipo: 'Pizza',
      precio: '$$',
      distancia: '5 min caminando',
      horario: 'Lun-Vie 13:00-22:00 | Sáb 14:00-21:00 | Dom: Cerrado',
      descripcion: 'Pizzas al momento con ingredientes frescos. Ambiente familiar y tranquilo. La pizza 4 quesos es la favorita.',
      imagen: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80',
      lat: 21.1504, lng: -101.7098,
      resenas: [
        { id: 1, usuario: 'Carlos M.', comentario: 'La pizza está buenísima y la hacen al momento. El lugar es muy limpio.', calificacion: 5, fecha: '2025-05-28' }
      ]
    },
    {
      id: 8,
      nombre: 'Pavido Navido Mariscos',
      tipo: 'Mariscos',
      precio: '$$',
      distancia: '6 min caminando',
      horario: 'Lun-Dom 11:00-18:00',
      descripcion: 'Mariscos estilo gourmet a precio accesible. Calificación perfecta 5.0. El ceviche mitotero y aguachile son imperdibles.',
      imagen: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=400&q=80',
      lat: 21.1500, lng: -101.7098,
      resenas: [
        { id: 1, usuario: 'Valeria C.', comentario: 'Los mariscos son fresquísimos y la presentación es increíble. El servicio es muy amable.', calificacion: 5, fecha: '2025-06-05' }
      ]
    },
    {
      id: 9,
      nombre: 'La Embajada - Cocina Artesanal Argentina',
      tipo: 'Argentina',
      precio: '$$',
      distancia: '6 min caminando',
      horario: 'Mar-Dom 12:00-18:00 | Lun: Cerrado',
      descripcion: 'Empanadas artesanales y choripanes frente al OXXO de La Salle. Calificación 4.9. Un rincón de Argentina en León.',
      imagen: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&q=80',
      lat: 21.1497, lng: -101.7094,
      resenas: [
        { id: 1, usuario: 'Jimena R.', comentario: 'Las empanadas son increíbles y el dueño es muy simpático. Siempre vuelvo.', calificacion: 5, fecha: '2025-06-04' }
      ]
    },
    {
      id: 10,
      nombre: 'Pizzas las Cuadradas Suc. Campestre',
      tipo: 'Pizza',
      precio: '$$',
      distancia: '7 min caminando',
      horario: 'Lun-Dom 13:00-21:00',
      descripcion: 'Pizzas con ese sabor dulce tan característico. Buenas promociones y chimichurri picante. Clásico del campus.',
      imagen: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80',
      lat: 21.1498, lng: -101.7115,
      resenas: [
        { id: 1, usuario: 'Omar N.', comentario: 'El sabor dulce de la pizza es único. Las promociones son muy buenas.', calificacion: 4, fecha: '2025-05-15' }
      ]
    },
    {
      id: 11,
      nombre: 'Mi Tierra',
      tipo: 'Comida Mexicana',
      precio: '$$',
      distancia: '15 min caminando',
      horario: 'Lun-Dom 8:00-14:30',
      descripcion: 'Chilaquiles, cecina y jugos naturales. Ambiente rodeado de plantas. Ideal para el lunch tranquilo entre semana.',
      imagen: 'https://images.unsplash.com/photo-1570275239925-4af0aa93a0dc?w=400&q=80',
      lat: 21.1476, lng: -101.7080,
      resenas: [
        { id: 1, usuario: 'Sandra O.', comentario: 'Los chilaquiles son los mejores. El lugar es precioso con todas las plantas.', calificacion: 5, fecha: '2025-05-15' }
      ]
    },
    {
      id: 12,
      nombre: 'Amarello Campestre',
      tipo: 'Café / Brunch',
      precio: '$$',
      distancia: '18 min caminando',
      horario: 'Lun 8:00-14:00 | Mar-Sáb 8:00-23:00 | Dom 8:00-18:00',
      descripcion: 'Café de especialidad, brunch y cenas. Pet-friendly con terraza. Uno de los mejores de la zona Campestre.',
      imagen: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&q=80',
      lat: 21.1529, lng: -101.7002,
      resenas: [
        { id: 1, usuario: 'Laura R.', comentario: 'El crème brûlée y el café son increíbles. Perfectos para estudiar en la terraza.', calificacion: 5, fecha: '2025-06-03' }
      ]
    },
    {
      id: 13,
      nombre: 'Café Del Bosque Terraza',
      tipo: 'Café',
      precio: '$$',
      distancia: '18 min caminando',
      horario: 'Lun-Vie 6:30-20:30 | Sáb 9:00-14:00 | Dom: Cerrado',
      descripcion: 'Café económico con terraza. Drinks y pasteles a buen precio. Ambiente tranquilo para estudiar.',
      imagen: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80',
      lat: 21.1527, lng: -101.7098,
      resenas: [
        { id: 1, usuario: 'Rodrigo S.', comentario: 'La bebida y el pan son buenos y muy accesibles. Perfecto para el descanso entre clases.', calificacion: 4, fecha: '2025-05-28' }
      ]
    },
    {
      id: 14,
      nombre: 'Ponderosa 37',
      tipo: 'Comida Mexicana',
      precio: '$$',
      distancia: '20 min caminando',
      horario: 'Mar-Dom 13:30-23:30',
      descripcion: 'Bar & grill con buena comida mexicana. Ideal para festejar entre compañeros al terminar exámenes.',
      imagen: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80',
      lat: 21.1495, lng: -101.7066,
      resenas: [
        { id: 1, usuario: 'Miguel A.', comentario: 'Buen lugar para convivir después de los finales. La comida está rica y el ambiente es muy agradable.', calificacion: 4, fecha: '2025-05-30' }
      ]
    },
    {
      id: 15,
      nombre: 'Doña Chilaca',
      tipo: 'Comida Mexicana',
      precio: '$$',
      distancia: '20 min caminando',
      horario: 'Lun-Sáb 8:00-17:00 | Dom 8:00-18:00',
      descripcion: 'Chilaquiles y café de olla imperdibles. Más de 1300 reseñas positivas. Uno de los favoritos de la zona.',
      imagen: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80',
      lat: 21.1470, lng: -101.7094,
      resenas: [
        { id: 1, usuario: 'Hector V.', comentario: 'El café de olla es obligatorio. Los chilaquiles con salsa de cilantro son los mejores de León.', calificacion: 5, fecha: '2025-05-22' }
      ]
    },
    {
      id: 16,
      nombre: 'La María Barbacoa Borracha',
      tipo: 'Barbacoa',
      precio: '$$',
      distancia: '22 min caminando',
      horario: 'Lun-Dom 9:00-17:00',
      descripcion: 'Barbacoa de res estilo jalisco. Ambiente familiar con vista desde el segundo piso. Más de 800 reseñas positivas.',
      imagen: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=400&q=80',
      lat: 21.1479, lng: -101.7085,
      resenas: [
        { id: 1, usuario: 'Daniel F.', comentario: 'La barbacoa es jugosa y con mucho sabor. Las porciones son generosas y el servicio muy amable.', calificacion: 5, fecha: '2025-05-18' }
      ]
    },
    {
      id: 17,
      nombre: 'Cencalli Restaurante',
      tipo: 'Comida Mexicana',
      precio: '$$',
      distancia: '22 min caminando',
      horario: 'Mar-Jue 9:00-15:30 | Vie-Dom 9:00-17:00 | Lun: Cerrado',
      descripcion: 'Casona colorida estilo mexicano. Los chilaquiles Cencalli son su especialidad. Terraza muy agradable.',
      imagen: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80',
      lat: 21.1463, lng: -101.7138,
      resenas: [
        { id: 1, usuario: 'Patricia M.', comentario: 'El lugar es muy bonito y los chilaquiles valen la pena. La terraza es muy agradable.', calificacion: 4, fecha: '2025-06-04' }
      ]
    },
    {
      id: 18,
      nombre: 'Tres Ángeles Restaurante',
      tipo: 'Comida Mexicana',
      precio: '$$',
      distancia: '25 min caminando',
      horario: 'Lun-Dom 8:00-23:00',
      descripcion: 'Menú variado con desayunos y cenas. Buen ambiente para reuniones de equipo o eventos de la universidad.',
      imagen: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80',
      lat: 21.1555, lng: -101.7058,
      resenas: [
        { id: 1, usuario: 'Jimena R.', comentario: 'Buena atención y menú muy variado. Perfecto para venir con el equipo de proyecto.', calificacion: 4, fecha: '2025-05-18' }
      ]
    },
    {
      id: 19,
      nombre: 'Coffee Dübendorf',
      tipo: 'Café',
      precio: '$$',
      distancia: '25 min caminando',
      horario: 'Lun-Vie 6:30-22:00 | Sáb-Dom 7:00-22:00',
      descripcion: 'Café acogedor con excelente servicio. Ideal para estudiar o platicar. Variedad de bebidas y postres.',
      imagen: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80',
      lat: 21.1546, lng: -101.7096,
      resenas: [
        { id: 1, usuario: 'Ana G.', comentario: 'El lugar es súper cómodo para trabajar. Las bebidas frías están deliciosas.', calificacion: 4, fecha: '2025-06-02' }
      ]
    },
    {
      id: 20,
      nombre: 'Público Gourmet',
      tipo: 'Pizza',
      precio: '$$',
      distancia: '25 min caminando',
      horario: 'Mar-Jue 16:00-22:00 | Vie-Sáb 16:00-23:00',
      descripcion: 'Pizzas artesanales en ambiente relajante. Calificación perfecta 5.0. Para cuando quieres algo diferente.',
      imagen: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80',
      lat: 21.1557, lng: -101.7060,
      resenas: [
        { id: 1, usuario: 'Carlos M.', comentario: 'Las pizzas son increíbles, todas las que probamos estaban deliciosas.', calificacion: 5, fecha: '2025-06-05' }
      ]
    },
    {
      id: 21,
      nombre: 'Starbucks Las Torres',
      tipo: 'Café',
      precio: '$$',
      distancia: '28 min caminando',
      horario: 'Lun-Sáb 7:00-21:30 | Dom 7:30-21:30',
      descripcion: 'El Starbucks más cercano al campus. Buena opción para estudiar con wifi y enchufes disponibles.',
      imagen: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&q=80',
      lat: 21.1541, lng: -101.6979,
      resenas: [
        { id: 1, usuario: 'Karla S.', comentario: 'Me gusta para estudiar. El frappuccino de caramelo nunca falla.', calificacion: 4, fecha: '2025-05-25' }
      ]
    },
    {
      id: 22,
      nombre: 'Bomboutique Pastelería & Bistró',
      tipo: 'Pastelería / Bistró',
      precio: '$$',
      distancia: '30 min caminando',
      horario: 'Lun-Sáb 7:30-23:00 | Dom 9:00-19:00',
      descripcion: 'Ambiente francés, pasteles artesanales y brunch. Más de 800 reseñas. Muy recomendado para ocasiones especiales.',
      imagen: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80',
      lat: 21.1518, lng: -101.7007,
      resenas: [
        { id: 1, usuario: 'María J.', comentario: 'El brownie es absolutamente perfecto. El ambiente te hace sentir en Francia.', calificacion: 5, fecha: '2025-06-01' }
      ]
    },
    {
      id: 23,
      nombre: 'Tacos Papis Campestre',
      tipo: 'Tacos',
      precio: '$$',
      distancia: '30 min caminando',
      horario: 'Lun-Jue 18:00-00:00 | Vie-Dom 14:00-01:00',
      descripcion: 'Tacos nocturnos con ingredientes frescos y porciones generosas. Ideal para la noche de estudio.',
      imagen: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80',
      lat: 21.1524, lng: -101.7160,
      resenas: [
        { id: 1, usuario: 'Luis G.', comentario: 'Los tacos al pastor están espectaculares. El servicio es muy amable.', calificacion: 5, fecha: '2025-06-03' }
      ]
    },
    {
      id: 24,
      nombre: 'Mesoncito Taquería',
      tipo: 'Tacos',
      precio: '$$',
      distancia: '30 min caminando',
      horario: 'Lun-Jue 14:00-22:30 | Vie-Sáb 14:00-23:00 | Dom 14:00-22:00',
      descripcion: 'Tacos con tortillas hechas a mano. El suadero y la gaonera son imperdibles. Salsas artesanales increíbles.',
      imagen: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80',
      lat: 21.1530, lng: -101.7159,
      resenas: [
        { id: 1, usuario: 'Roberto A.', comentario: 'Las tortillas hechas a mano marcan la diferencia. El suadero es exquisito.', calificacion: 5, fecha: '2025-06-02' }
      ]
    },
    {
      id: 25,
      nombre: 'Lilió',
      tipo: 'Panadería / Café',
      precio: '$$',
      distancia: '32 min caminando',
      horario: 'Lun-Vie 8:00-21:00 | Sáb-Dom 8:00-15:00',
      descripcion: 'Pan artesanal y café de especialidad. La Rosca de Reyes es su especialidad. Ambiente tranquilo y elegante.',
      imagen: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80',
      lat: 21.1519, lng: -101.7172,
      resenas: [
        { id: 1, usuario: 'Sofía R.', comentario: 'La Rosca de Reyes es la mejor de León. El pan siempre está fresco.', calificacion: 4, fecha: '2025-05-30' }
      ]
    },
    {
      id: 26,
      nombre: 'El Almacén del Bife',
      tipo: 'Carnes / Parrilla',
      precio: '$$$',
      distancia: '20 min caminando',
      horario: 'Lun-Sáb 13:00-00:00 | Dom 13:00-19:00',
      descripcion: 'Cortes y parrilla en Lomas del Campestre. Para cuando quieres celebrar algo especial con el equipo.',
      imagen: 'https://images.unsplash.com/photo-1558030006-450675393462?w=400&q=80',
      lat: 21.1495, lng: -101.7046,
      resenas: [
        { id: 1, usuario: 'Hector V.', comentario: 'Mi restaurante favorito en León. La carne es increíble. Para ocasiones especiales.', calificacion: 5, fecha: '2025-04-20' }
      ]
    },
    {
      id: 27,
      nombre: 'Mariano Asador Brunch & Grill',
      tipo: 'Brunch / Parrilla',
      precio: '$$$',
      distancia: '22 min caminando',
      horario: 'Lun-Vie 8:00-14:00 | Sáb 8:00-22:00 | Dom 8:00-19:00',
      descripcion: 'Calificación 4.9. Desayunos gourmet y parrilla con terraza muy cuidada. Valet parking disponible.',
      imagen: 'https://images.unsplash.com/photo-1551183053-bf91798a8ffe?w=400&q=80',
      lat: 21.1503, lng: -101.7051,
      resenas: [
        { id: 1, usuario: 'Sandra O.', comentario: 'Una de las mejores experiencias de brunch en León. Todo hecho al momento.', calificacion: 5, fecha: '2025-05-25' }
      ]
    },
    {
      id: 28,
      nombre: 'Velas Sea Food',
      tipo: 'Mariscos',
      precio: '$$$',
      distancia: '22 min caminando',
      horario: 'Lun 9:00-19:00 | Mar: Cerrado | Mié-Dom 9:00-19:00',
      descripcion: 'Mariscos frescos premium con más de 1700 reseñas positivas. El marlín a la vinagreta es imperdible. Solo efectivo.',
      imagen: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=400&q=80',
      lat: 21.1468, lng: -101.7111,
      resenas: [
        { id: 1, usuario: 'Diana I.', comentario: 'El mejor lugar de mariscos en León. Todo fresquísimo y el servicio impecable.', calificacion: 5, fecha: '2025-06-01' }
      ]
    },
    {
      id: 29,
      nombre: 'Du Blè Bistro',
      tipo: 'Francesa',
      precio: '$$$',
      distancia: '35 min caminando',
      horario: 'Mar-Sáb 14:00-23:00 | Dom 14:00-18:00 | Lun: Cerrado',
      descripcion: 'El único restaurante francés auténtico de León. Para ocasiones muy especiales. Servicio de clase mundial.',
      imagen: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80',
      lat: 21.1525, lng: -101.7169,
      resenas: [
        { id: 1, usuario: 'Profesora M.', comentario: 'El salmón es uno de los mejores que he probado en mi vida. Servicio impecable.', calificacion: 5, fecha: '2025-04-15' }
      ]
    }
  ]);

  get restaurantes() { return this._restaurantes; }

  agregarResena(restauranteId: number, resena: Omit<Resena, 'id' | 'fecha'>) {
    this._restaurantes.update(lista =>
      lista.map(r => {
        if (r.id === restauranteId) {
          const nuevaResena: Resena = {
            ...resena,
            id: r.resenas.length + 1,
            fecha: new Date().toISOString().split('T')[0]
          };
          return { ...r, resenas: [...r.resenas, nuevaResena] };
        }
        return r;
      })
    );
  }
   calcularPromedio(resenas: Resena[]): number {
    if (resenas.length === 0) return 0;
    return resenas.reduce((s, r) => s + r.calificacion, 0) / resenas.length;
  }
}
