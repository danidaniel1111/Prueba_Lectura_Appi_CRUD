import { useState, useEffect } from "react";
export function FichaPost({ post, setter_error, evento_id_hijo }) {
  const [nombre_usuario_post, setNombreUsuario] = useState(
    "Autor desconocido en la Base de Datos",
  );

  useEffect(() => {
    const controlador = new AbortController();
    const pedir_usuario_otra_api = async () => {
      try {
        const respuesta = await fetch(
          `https://jsonplaceholder.typicode.com/users/${post.userId}`,
          { signal: controlador.signal },
        );
        if (!respuesta.ok) {
          throw new Error(`Fallo del servidor: Codigo: ${respuesta.status}`);
        }
        const datos_servidor = await respuesta.json();
        setNombreUsuario(datos_servidor.name);
      } catch (err) {
        if (err.name === "AbortError") {
          setter_error("Peticion cancelada por el usuario");
          return;
        }
        setter_error("No se encuentra el usuario en la base de datos");
      }
    };
    pedir_usuario_otra_api();

    return () => {
      controlador.abort();
    };
  }, [post.userId]);

  return (
    <div className="ficha_empleado" onClick={evento_id_hijo} data-id={post.id}>
      <p className="post_autor">Nombre de Autor: {nombre_usuario_post}</p>
      <p className="post_titulo">Título : {post.title}</p>
      <p className="post_contenido">{post.body}</p>
    </div>
  );
}

/*

  {
    "id": 1,
    "name": "Leanne Graham",
    "username": "Bret",
    "email": "Sincere@april.biz",
    "address": {
      "street": "Kulas Light",
      "suite": "Apt. 556",
      "city": "Gwenborough",
      "zipcode": "92998-3874",
      "geo": {
        "lat": "-37.3159",
        "lng": "81.1496"
      }
    },
    "phone": "1-770-736-8031 x56442",
    "website": "hildegard.org",
    "company": {
      "name": "Romaguera-Crona",
      "catchPhrase": "Multi-layered client-server neural-net",
      "bs": "harness real-time e-markets"
    }
  },



*/
