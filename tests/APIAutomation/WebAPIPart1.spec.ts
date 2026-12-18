import {test, expect, request} from "@playwright/test"

const data_Payload = {userEmail:"chswathia409@gmail.com",userPassword:"Test@123"};
let token = "";
const header_payload = {orders:[{country:"India",productOrderedId:"6960eac0c941646b7a8b3e68"}]}
let order_id : any;

test.beforeAll("api", async ()=> {

    const api_instance = await request.newContext();
    const response = await api_instance.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
           data : data_Payload,
        });
    
     expect(response.ok()).toBeTruthy();
     const loginresponse = await response.json();
     token = loginresponse.token;
     console.log(loginresponse);

     console.log("****************************")

     const api_session = await request.newContext();
     const order_response = await api_session.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
             data : header_payload,
             headers : {
                'Authorization' : token,
                'Content-Type' : 'application/json'
             }
        })

        const O_response = await order_response.json();
        order_id = O_response.orders;
        console.log(order_id)






})

test("api login Stest validation", async ({page}) =>{


    // token can be stored in localstorage/sessionstorage/cookies
    console.log(token);
    page.addInitScript(value => {
            window.localStorage.setItem('token', value)}, token)


    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await expect(page.getByRole("button", {name : "Home"})).toBeVisible();


    })

   test("creating order using API", async ({page}) =>{

        page.addInitScript(value => {
            window.localStorage.setItem('token', value)
        }, token)

        await page.goto("https://rahulshettyacademy.com/client");
        await page.locator("button[routerlink*='myorders']").click();
        await page.locator("tbody").waitFor();

        const order_ids = await page.locator("tbody tr th").allTextContents();
        console.log(order_ids)

       for(let i = 0; i<order_ids.length; i++){
            if(order_ids[i].includes(order_id)){
                page.locator("tbody tr").nth(i).locator("button",{hasText : "View"}).click();
        }
    }
    await expect(page.getByText(" order summary ")).toBeVisible();

   })