const {test,expect}=require("@playwright/test");
import {faker} from "@faker-js/faker"
test("generate randon user data",async()=>{
    const name=faker.person.fullName();
    const email=faker.internet.email();
    const city=faker.location.city();

    console.log("name:",name);
     console.log("email:",email)
      console.log("city:",city)

       await expect(name).toBeTruthy()
       await expect(email).toContain('@')
       await expect(city).toBeTruthy()
})