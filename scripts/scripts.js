const productos = [
    { nombre: "Laptop", precio: 1200 },
    { nombre: "Mouse", precio: 25 },
    { nombre: "Teclado", precio: 50 },
    { nombre: "Monitor", precio: 300 },
    { nombre: "Silla Gamer", precio: 450 },
    { nombre: "Audífonos", precio: 80 },
    { nombre: "Webcam", precio: 60 },
    { nombre: "USB 128GB", precio: 30 },
    { nombre: "Impresora", precio: 200 },
    { nombre: "Tablet", precio: 500 }
]; 

// 1️⃣ Recorrer y mostrar productos (forEach)

productos.forEach(element => {
    console.log(`${element.nombre}: $${element.precio}`)
});

//2️⃣ Crear un array de nombres de productos y verificar disponibilidad (map + includes)

