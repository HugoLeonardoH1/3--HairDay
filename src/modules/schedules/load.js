import { scheduleFetchByDay } from '../../services/schedule-fetch-by-day.js'
import { schedulesShow }from "../schedules/show.js"
import {hoursLoad} from '../form/hours-load.js'

const selectedDate = document.getElementById("date") //Seleciona input de data
export async function schedulesDay(){
//Obtém da data do input
const date = selectedDate.value

//Buscar na API os agendamentos.
const dailySchedules = await scheduleFetchByDay({ date })

//Exibe os agendamentos

schedulesShow({ dailySchedules })
  //Renderiza as horas disponiveis
hoursLoad({ date,dailySchedules })

}