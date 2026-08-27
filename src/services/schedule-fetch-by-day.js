import { apiConfig } from "./api-config"
import dayjs from "dayjs"


export async function scheduleFetchByDay({ date }){
  try {

    //Faz a requisição
    const response = await fetch(`${apiConfig.baseURL}/schedules`)

    //converte para JSON
    const data = await response.json()

    //Filtra os agendamentos pelo dia selecionado
    const dailySchedule = data.filter((schedule)=> dayjs(date).isSame(schedule.when,"day")
  )
  return dailySchedule
  } catch (error) {
    console.log(error)
    alert("Não foi possivel buscar os agendamentos do dia selecionado")
  }
}