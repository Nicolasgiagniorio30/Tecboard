import { TituloFormulario } from '../TituloFormulario';
import { CampoFormulario } from '../CampoFormulario';
import { CampoEntrada } from '../CampoEntrada';
import { ListaSuspensa } from '../ListaSuspensa';
import { Label } from '../Label';
import { Botao } from '../Botao';
import './formulario-evento.estilos.css'

export function FormularioEvento({ temas, aoSubmeter }) {
  function aoFormSubmetido(formData) {
    const evento = {
      capa: formData.get('capa'),
      tema: temas.find(function(item){
        return item.id == formData.get('tema')
      }),
      data: new Date(formData.get('dataEvento')),
      titulo: formData.get('nomeEvento')
  }
  aoSubmeter(evento)

}

return (
  <form className='form-evento' action={aoFormSubmetido}>
    <TituloFormulario>
      Preencha para criar um evento:
    </TituloFormulario>
    <div className="campos">
      <CampoFormulario>
        <Label htmlFor="nomeEvento">
          Qual o nome do evento?
        </Label>
        <CampoEntrada type="text" id='nomeEvento' placeholder="Summer dev hits " name='nomeEvento' />
      </CampoFormulario>
      <CampoFormulario>
        <Label htmlFor="capa">
          Endereço da imagem de capa
        </Label>
        <CampoEntrada type="text"
          id='capa'
          placeholder="http://..."
          name='capa' />
      </CampoFormulario>

      <CampoFormulario>
        <Label htmlFor="dataEvento">
          Data do evento
        </Label>
        <CampoEntrada type="date" id='dataEvento' placeholder="dd/mm/yyyy" name='dataEvento' />
      </CampoFormulario>
      <CampoFormulario>
        <Label htmlFor="tema">
          Tema do evento
        </Label>
        <ListaSuspensa id="tema" name="tema" itens={temas} />
      </CampoFormulario>

    </div>
    <div className='acoes'>
      <Botao>
        Criar evento
      </Botao>
    </div>
  </form>
)
}