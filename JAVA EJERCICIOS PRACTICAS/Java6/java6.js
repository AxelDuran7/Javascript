    function mostrarPrecio() {
      let pizza = document.getElementById("pizzas").value;
      let precio = "";

      switch (pizza) {
        case "jyq":
          precio = "$15000";
          break;
        case "muzza":
          precio = "$10000";
          break;
        case "morrones":
          precio = "$1800";
          break;
        default:
          precio = "";
      }

      document.getElementById("precio").value = precio;
    }