import {test as base, expect, Page} from "@playwright/test"

type loggeduser = {loggedInUser : Page}

export const test = base.extend<loggeduser>({
    
    loggedInUser : async({page}, use) => {
        //login steps
        console.log("Login sucess")
        await use(page)
    }
})

export {expect}
