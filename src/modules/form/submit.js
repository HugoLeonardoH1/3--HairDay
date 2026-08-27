import dayjs from "dayjs"


import { scheduleNew } from "../../services/schedule-new.js"
import {schedulesDay} from  "../schedules/load.js"

const form = document.querySelector("form")
const selectedDate = document.getElementById("date")
const clientName  = document.getElementById("client")
const inputToday = dayjs(new Date()).format("YYYY-MM-DD")

//Carrega a data atual e define a data minima
//Impede fazer agendamento no passado.
selectedDate.value = inputToday
selectedDate.min = inputToday



form.onsubmit = async (event) =>{
  //Previne comportamento padrão de carregar a pagina!
  event.preventDefault()

  try{
    //recuperando nome do cliente.
  const name = clientName.value.trim()

    if(!name){
      return alert("Informe o nome do cliente.")
    }

    //recuperando o horário selecionado.
    const hourSelected = document.querySelector(".hour-selected")


    //Recuperando o horario selecionado
    if(!hourSelected){
      return alert("Selecione a hora")
    }

    //Recupera somente a hora.
    const [hour] = hourSelected.innerText.split(":")

    //Insere a hora do agendamento na data 
    const when = dayjs(selectedDate.value).add(hour,"hour")
    

    //Gera um ID
    const id = new Date().getTime()

    //Faz o agendamento
    await scheduleNew({
      id, 
      name, 
      when
    })

    //Recarrega os agendamentos.

    await schedulesDay()
    //Limpa o input de nome do cliente
    clientName.value = ""

  } catch (error){
    alert("Não foi possivel realizar o agendamento")
    console.log(error)


  }

}
