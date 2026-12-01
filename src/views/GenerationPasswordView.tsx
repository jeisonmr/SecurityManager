import Title from "@core/component/Title"
import GenerationPassword from "@components/GenerationPassword"


const GenerationPasswordView = () => {
  return (
    <section className="flex flex-col gap-4">
     <Title title="Gestor de contraseñas" subtitle="Generación de contraseñas seguras" />
     <GenerationPassword />
    </section>
  )
}

export default GenerationPasswordView