
async function getData(){
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        const data = await response.json();
        const table = document.getElementById("users");

        data.forEach(users => {
            const row = document.createElement("tr");

            row.innerHTML = `
            <td>${users.name}</td>
            <td>${users.email}</td>
        
        `;

        table.appendChild(row);

     });

    }catch(error){
        console.log(error);
    }
}
getData();


