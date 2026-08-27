import {  schedulesDay  } from "./load.js"
import { scheduleCancel } from "../../services/schedule-cancel.js"

const periods = document.querySelectorAll(".period")


//Gera evento de click para cada lista (Manha tarde e noite)

periods.forEach((period) => {
  //Captura evento de clique na lista
  period.addEventListener("click", async (event) => {
    if(event.target.classList.contains("cancel-icon")){
      //Obtem a LI do elemento clicado.
      const item = event.target.closest("li")
      //PEga o id do agendamento para remover
      const { id } = item.dataset
      //COnfirma que o id foi selecionado.
      if (id) {
        //Confirma se o usuário quier cancelar!
        const isConfirm = confirm("Tem certeza que deseja cancelar o agendamento?")
        
        if (isConfirm) {
          //Faz requisição na API para cancelar
          await scheduleCancel({ id })
          //Recarrega os agendamentos       
          schedulesDay()   
        }
      }

    }
  })

})
