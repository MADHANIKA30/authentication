import{add,subtract} from "../utils/calculator.js";
describe("Calculator",()=>{
    test("should add two numbers correctly",()=>{
        expect(add(2,3)).toBe(5);
    });
    test("should subtract two numbers correctly",()=>{
        expect(subtract(5,3)).toBe(2);
    });
});

/*test("should add negative numbers correctly",()=>{
    expect(add(-2,-3)).toBe(-5);
});*/