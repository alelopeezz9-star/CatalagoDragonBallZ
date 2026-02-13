const inst = Vue.createApp({
    created() {
        const id = new URLSearchParams(window.location.search).get('id');
        id ? this.cargarDetallePersonaje(id) : this.cargarPersonajes();
    },
    data() {
        return {
            personajes: [],
            personajesFiltrados: [],
            seleccionarCategoria: "Todos",
            personaje: null, 
        }
    },
    methods: {
        cargarPersonajes(){
            axios.get("https://dragonball-api.com/api/characters?limit=10").then(respuesta => {
                this.personajes = respuesta.data.items;
                console.log(respuesta);
                this.personajesFiltrados=this.personajes;
 
            });
        },
        cargarDetallePersonaje(id) {
            axios.get(`https://dragonball-api.com/api/characters/${id}`)
                .then(res => this.personaje = res.data)
                .catch(err => console.error("Error detalle:", err));
        },
       filtrarPorCategoria(categoria){
            this.seleccionarCategoria=categoria;
            if(this.seleccionarCategoria=='Todos'){
                this.personajesFiltrados=this.personajes;
            }
            else{
                this.personajesFiltrados=this.personajes.filter(personaje=>personaje.race.includes(categoria));
            }
        },
        verDetalles(id) {
            location.href = `carac.html?id=${id}`;
        }
    } 
}).mount("#contenedor");