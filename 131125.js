let array = ["isma", "windy", "jessica", "nabila", "sarah", "nissa", "julia", "asih",
     "indah", "citra", "tasya", "teh imas"];

     let karakter = "isma"

for (let index = 0; index < array.length; index++) {
    document.write("karakter:", array[index]);

    if (array[index] === "isma") {
        document.write(" -> Isma is Sanaya's Wife <br>");
        }else if (array[index] === "windy") {
            document.write(" -> Windy  is Adly's Wife <br>");
        }else if (array[index] === "julia") {
            document.write(" -> Julia is Jimny's Wife <br>");
        }else if (array[index] === "citra") {
            document.write(" -> Citra  is Jimny's Wife  karbit jir <br>");
        }else if (array[index] === "nabila") {
            document.write(" -> Nabila is Adly's Wife  karbit jir <br>");
        }else {
        document.write(" -> Karakter Lain Dengan kisah menarik. <br>");
    }
}