import {test,expect,Locator} from "@playwright/test";

test.describe("Static Table Validation", ()=>{

        test("Web Table", async ({page})=>{

        //get no of rows in table

            await page.goto("https://sdetqa.vercel.app/autoplay");
            const no_of_rows :Locator = page.locator("//h3[text()=' Static Web Table']//following-sibling::table//tbody//tr");
            console.log("No of rows in table", await no_of_rows.count());
            await expect(no_of_rows).toHaveCount(4);

        //get no of columns in table

            const no_of_columns = page.locator("//h3[text()=' Static Web Table']//following-sibling::table//thead//th");
             console.log("No of columns in table", await no_of_columns.count());
            await expect(no_of_columns).toHaveCount(5);


        //Read all data from 3rd row

            const first_table_headers = await page.locator("table").first().locator('thead th').allInnerTexts();
            const third_row_data = await page.locator("//h3[text()=' Static Web Table']//following-sibling::table//tbody//tr[3]//td").allInnerTexts();
            console.log(first_table_headers);
            console.log(third_row_data);
        /*    for(let p of third_row_data){
                console.log(p.split("\t").map(txt => txt?.trim()));
            } */

        //Read all the data from the table expect header
            
        let table_data : string[][] = [];
        const row_count = no_of_rows.count();

        console.log("productname \t category \t price \t stock \t status");

        for(let i =0; i<await row_count; i++){
           const cell_value = await no_of_rows.nth(i).locator('td').allInnerTexts();
           table_data.push(cell_value);
           console.log(`values in ${i} row are`, cell_value);

        }
        console.log("Only first row printing", table_data[0]);
        console.log("only 3rd column of particular row", table_data[0][2]);
        console.log(table_data.length);
       
        //Print all product names from the table and push to seperate array
    const prod_array = [];

      for(let i =0; i<table_data.length; i++){
        const product_names = table_data[i][0];
        prod_array.push(product_names);
      
    }

    console.log(prod_array);
    expect(prod_array).toEqual(["Laptop", "Mouse", "Keyboard", "Monitor"]);


    // Print products where Stock = 0

    const oos = [];

    for(let i =0; i<table_data.length; i++){
         const validate = table_data[i][4];
         if(validate === "Out of Stock"){
                console.log(table_data[i][0]);
                oos.push(table_data[i][0]);
         }
    }
    // count of oos items
    console.log("OOS items are", oos.length);
    expect(oos.length).toBe(1);


    //way2

    for(let i =0; i<table_data.length; i++){
        const validate = table_data[i][3];
        if(validate === '0'){
            console.log(table_data[i][0]);
        }
    }

    //Print products where Status = "In Stock" 

    const Instock_product = [];
    for(let i=0; i<table_data.length; i++){
        const cell_values = table_data[i][4];
        if(cell_values === "In Stock"){
            console.log(table_data[i][0]);
              Instock_product.push(table_data[i][0]);
        }
    }
    console.log(Instock_product);

    //count the no of instock products

    console.log("Instock Items are ", Instock_product.length);
    expect(Instock_product.length).toBe(3);

    //Get price of a specific product (e.g., Mouse)

    for(let i =0; i<table_data.length; i++){
          const val = table_data[i][0];
          if(val === "Mouse"){
            console.log("price of Mouse is :", table_data[i][2]);
            expect(table_data[i][2]).toEqual('$29');
           }
         }

        let sum   = 0;
        const values = [];

        for(let i =0; i<table_data.length; i++)
        {
            const original_price = table_data[i][2];
            values.push(original_price);
        }
        console.log(values);

        for(let i = 0; i< values.length; i++){
            const val = values[i].replace('$', '');
            const num =  Number(val);
            sum += num;
        }

        console.log("sum of all the prices", sum);
        expect(sum).toBe(1456);

        //Find product with highest price

        let maxvalue = Number(table_data[0][2].replace('$', ''));

        for(let i = 0; i<table_data.length; i++){
            const val = Number(table_data[i][2].replace('$',''));
            if(val>=maxvalue)
                console.log("product value of highest price", table_data[i][0]);
        
        }

        //find product with lowest price

        let minvalue = Number(table_data[1][2].replace('$', ''));

        for(let i = 0; i<table_data.length; i++){
            const val = Number(table_data[i][2].replace('$',''));
            if(val<=minvalue){
                console.log("product value of lowest price", table_data[i][0]);
        
            }

        }
        // products less than 100 price

        for(let i = 0; i<table_data.length; i++){
            const val = Number(table_data[i][2].replace('$',''));
            if(val<100){
                 console.log("product value of less than 100 price", table_data[i][0]);
            }
        }
    })

})