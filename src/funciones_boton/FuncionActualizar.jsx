export function FuncionActualizar({ setter_title, setter_body }) {
  return (
    <>
      <div className="contenedor_input_actualizar">
        <h1>Actualizar Post con PATCH</h1>
        <div className="contenedor_label_title">
          <label className="label_actualizar">Modica el titulo del post</label>
          <input
            type="text"
            className="input_title"
            onChange={(e) => setter_title(e.target.value)}
          ></input>
        </div>

        <div className="contenedor_label_body">
          <label className="label_actualizar">
            Modica el contenido del post
          </label>
          <input
            type="text"
            className="input_body"
            onChange={(e) => setter_body(e.target.value)}
          ></input>
        </div>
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
}

*/
