function analyzeWarehouse(products, warehouse) {


    const product = [
        { id: 1, name: "Laptop", price: 1200 },
        { id: 2, name: "Mouse", price: 25 },
        { id: 3, name: "Desk", price: 300 },
        { id: 4, name: "Chair", price: 150 }
    ];

    let ascending=product.sort((a,b)=>a.price -b.price);
    console.log("The Ascending Order:",ascending);
    let descending=product.sort((a,b)=>b.price -a.price)
    console.log("The Descending order:",descending);
    const warehous = [
        [1, 2, 3],
        [4, 1, 2],
        [3, 4, 1]
    ];

    for(let i=0; i<products.length; i++){
        return product;
        for(let i=0; i<warehouse.length; i++){
            if(products+warehouse){
                products=warehouse;
            }
        }
    }
    return price;

    let arr1=["Laptop" ,"costs", "$1200"];
    arr1.map();
    
    console.log(arr1);
} 


console.log(analyzeWarehouse(warehous=>warehous.flat()));


