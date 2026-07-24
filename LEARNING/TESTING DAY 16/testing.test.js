const addTask = require("./testing.js");
describe("addTask", () =>{
    it("add a new task to the list", () => {
        const result = addTask([],"Do Two Coding Daily");
        expect(result.length).toBe(1);
    });
    
});
