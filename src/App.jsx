import { useState, useEffect } from "react";
import { ListaFetch } from "./ListaFetch";
import { FuncionBotones } from "./FuncionBotones";
import { FuncionCrear } from "./funciones_boton/FuncionCrear";
import { FuncionActualizar } from "./funciones_boton/FuncionActualizar";
import "./index.css";

const link_api_lista = `https://jsonplaceholder.typicode.com/posts/`;
export function App() {
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [crear, setCrear] = useState(false);
  const [borrar, setBorrar] = useState(false);
  const [actualizar, setActualizar] = useState(false);
  const [borrar_post, setBorrarPost] = useState(false);
  const [actualizar_post, setActualizarPost] = useState(false);
  const [contenido_input_title, setTitle] = useState("");
  const [contenido_input_body, setBody] = useState("");
  // El padre guarda la memoria de lo que escribe el usuario
  const [formulario, setFormulario] = useState({
    titulo: "",
    contenido: "",

    id_usuario: "",
  });

  // Carga inicial (GET) de los posts
  useEffect(() => {
    const controller = new AbortController();
    const mostrar_info = async () => {
      try {
        setCargando(true);
        setError(null);
        const respuesta = await fetch(link_api_lista, {
          signal: controller.signal,
        });
        if (!respuesta.ok) {
          throw new Error(`Fallo en el servidor: Código = ${respuesta.status}`);
        }
        const lista_recibida = await respuesta.json();
        setDatos(lista_recibida);
      } catch (err) {
        if (err.name === "AbortError") {
          return;
        }
        setError(err.message);
      } finally {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      }
    };
    mostrar_info();

    return () => {
      controller.abort();
    };
  }, []);

  // Función manejadora que el padre le presta al hijo para actualizar las letras
  const manejar_cambio = (e) => {
    const { name, value } = e.target;
    setFormulario((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const crear_usuario = async () => {
    setError(null);
    // Sacamos los datos de nuestro estado formulario
    const { titulo, contenido, id_usuario } = formulario;

    //Validaciones básicas antes de disparar la petición externa
    if (titulo.trim() === "" || contenido.trim() === "") {
      setError("El título y el contenido no pueden estar vacíos.");
      return;
    }

    const id_usu_num = Number(id_usuario);

    if (id_usu_num < 11 || id_usu_num > 100) {
      setError("El ID de usuario debe estar entre 11 y 100.");
      return;
    }

    try {
      //Enviamos los datos a la API mediante un método POST
      const respuesta = await fetch(link_api_lista, {
        method: "POST",
        body: JSON.stringify({
          title: titulo,
          body: contenido,

          userId: id_usu_num,
        }),
        headers: {
          "Content-type": "application/json; charset=UTF-8",
        },
      });

      if (!respuesta.ok) {
        throw new Error("No se pudo crear el artículo en el servidor");
      }

      // La API nos devuelve el objeto recién creado con éxito
      const post_creado = await respuesta.json();

      setDatos((prev) => [post_creado, ...prev]);

      // Cerramos el formulario y limpiamos los campos
      setCrear(false);
      setFormulario({ titulo: "", contenido: "", id_usuario: "" });
    } catch (err) {
      setError(err.message);
    }
  };

  const sacar_id_post = async (e) => {
    if (!borrar && !actualizar) {
      return;
    }

    const id_post_actual = e.currentTarget.dataset.id;

    if (borrar_post) {
      //Si hemos pulsado el boton de eliminar post...

      //fetch para eliminar ese post
      try {
        const respuesta = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id_post_actual}`,
          { method: "DELETE" },
        );
        if (!respuesta.ok) {
          throw new Error(
            `Fallo en el borrado de post: Código ${respuesta.status}`,
          );
        } else {
          setDatos(
            datos.filter((post) => post.id !== parseInt(id_post_actual)),
          );
        }
      } catch (err) {
        setError(err.message);
      }

      setBorrarPost(false);
    } // Cierre de funcion de borrado
    if (actualizar_post) {
      setBody("");
      setTitle("");
      const campos_a_actualizar = {};

      //Comprobar que esta vacio y que no , y actualizamos en consecuencia

      if (
        contenido_input_title.trim() !== "" &&
        contenido_input_title.length > 0
      ) {
        campos_a_actualizar.title = contenido_input_title.trim();
      }

      if (
        contenido_input_body.trim() !== "" &&
        contenido_input_body.length > 0
      ) {
        campos_a_actualizar.body = contenido_input_body.trim();
      }

      //Hacemos fetch , y luego, con filter sacamos el post con el id_post_actual,  y metemos con spread lo que nos devuelve el servidor

      try {
        const respuesta = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id_post_actual}`,
          {
            method: "PATCH",
            body: JSON.stringify(campos_a_actualizar),
            headers: {
              "Content-type": "application/json; charset=UTF-8",
            },
          },
        );
        if (!respuesta.ok) {
          throw new Error(
            `Fallo en la actualizacion de post: Código ${respuesta.status}`,
          );
        }
        const post_modificado = await respuesta.json();
        setDatos([
          post_modificado,
          ...datos.filter((post) => post.id != id_post_actual),
        ]);
        setActualizarPost(false);
        setActualizar(false);
      } catch (err) {
        setError(err.message);
      }
    } //Cierre de actualizar Post
  };

  return (
    <>
      <h1>Prueba de Crud</h1>
      {error && <p className="mensaje_error_servidor">Error: {error}</p>}
      <FuncionBotones
        setter_crear={setCrear}
        setter_borrar={setBorrar}
        setter_update={setActualizar}
      />

      {cargando && <p className="mensaje_carga">Pidiendo Datos...</p>}

      {/* Le pasamos al hijo lo que necesita para pintar e interactuar */}
      {crear && (
        <div className="contenedor_crear_con_error">
          <FuncionCrear
            datos_formulario={formulario}
            on_cambio_input={manejar_cambio}
            accion_crear={crear_usuario}
          />
        </div>
      )}

      {borrar && (
        <button
          className="boton_modo_borrar"
          onClick={() => setBorrarPost((prev) => !prev)}
        >
          {borrar_post
            ? "Eliminar post seleccionado"
            : "Pulsame para eliminar post"}
        </button>
      )}
      {actualizar && (
        <div className="contenedor_boton_input_actualizar">
          <FuncionActualizar
            setter_title={setTitle}
            setter_body={setBody}
          ></FuncionActualizar>
          {(contenido_input_title.length >= 2 ||
            contenido_input_body.length >= 2) && (
            <button
              className="boton_modo_actualizar"
              onClick={() => setActualizarPost((prev) => !prev)}
            >
              {actualizar_post
                ? "Actualizar"
                : "Selecciona Post para Actualizar"}
            </button>
          )}
        </div>
      )}

      {!cargando && !crear && (
        <div className="contenedor_programa">
          {datos && (
            <ListaFetch
              lista_post={datos}
              setter_error={setError}
              evento_id={sacar_id_post}
            />
          )}
        </div>
      )}
    </>
  );
}
