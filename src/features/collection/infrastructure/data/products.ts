import type { Product } from "../../domain/Product";
export const products: Product[] = [
  { id:"agenda-semanal-pastel", name:"Agenda Semanal Pastel", category:"semanal", description:"Planifica tu semana con espacios amplios, listas y notas. Ideal para el día a día.", color:"pink", badge:"Más vendida", featured:true },
  { id:"planner-diario-corona", name:"Planner Diario Corona", category:"diaria", description:"Una página por día para organizar horarios, tareas y esos momentos que importan.", color:"mint", badge:"Favorita", featured:true },
  { id:"agenda-estudiante", name:"Agenda Estudiante", category:"estudiante", description:"Horarios, exámenes y tareas en un solo lugar para un año escolar sin estrés.", color:"yellow", badge:"Nueva" },
  { id:"planner-metas", name:"Planner de Metas", category:"metas", description:"Convierte tus ideas en pequeños pasos y celebra cada avance.", color:"purple" },
  { id:"agenda-mensual", name:"Agenda Mensual", category:"mensual", description:"Una visión clara de tus compromisos, proyectos y fechas importantes.", color:"coral" },
  { id:"agenda-creativa", name:"Agenda Creativa", category:"creativa", description:"Un espacio flexible para ideas, listas, notas y nuevos proyectos.", color:"lilac" }
];
