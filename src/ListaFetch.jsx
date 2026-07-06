import { useState, useEffect } from "react";
import { FichaPost } from "./FichaPost";
export function ListaFetch({ lista_post, setter_error, evento_id }) {
  return (
    <div className="contenedor_lista">
      {lista_post.map((post) => (
        <FichaPost
          key={post.id}
          post={post}
          setter_error={setter_error}
          evento_id_hijo={evento_id}
        />
      ))}
    </div>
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
