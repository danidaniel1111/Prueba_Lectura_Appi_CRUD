export function FuncionCrear({
  datos_formulario,
  on_cambio_input,
  accion_crear,
}) {
  return (
    <>
      <div className="contenedor_editar">
        <div className="contenedor_input_titulo">
          <label className="label_titulo">Escriba su titulo</label>
          <input
            name="titulo"
            value={datos_formulario.titulo}
            onChange={on_cambio_input}
            className="input_tarea_titulo"
            placeholder="Escriba su título"
            type="text"
          />
        </div>

        <div className="contenedor_input_titulo">
          <label className="label_textarea">Escriba su contenido</label>
          <textarea
            name="contenido"
            value={datos_formulario.contenido}
            onChange={on_cambio_input}
            className="input_tarea_contenido"
            rows="4"
            cols="50"
          />
        </div>
        <div className="contenedor_input_id_usuario">
          <label className="label_id_usuario">
            Escriba su id de usuario "entre 11 y 100"
          </label>
          <input
            name="id_usuario"
            value={datos_formulario.id_usuario}
            onChange={on_cambio_input}
            type="number"
            min="11"
            max="100"
          />
        </div>

        {/* Al pulsar este botón se activa 'crear_usuario' en el padre */}
        <button className="boton_crear_post" onClick={accion_crear}>
          Crear Post
        </button>
      </div>
    </>
  );
}

/*
  {
    "userId": 1,
    "id": 1,
    "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
    "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
  },

*/
