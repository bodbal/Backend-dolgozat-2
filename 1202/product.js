import db from "./db.js";

db.prepare(`CREATE NEW TABLE IF NO EXIST product(
    id INT 
    name TEXT,
    price INT,
    amount INT
    )`)

export const GetAllProducts =() => (`SELECT * FROM product`).all();
export const GetProductsByID =(id) => (`SELECT * FROM product WHERE id`).get(id);
export const CreateProduct =(id, name, price, amount) => (`INSERT INTO product(VALUE id ?, name ?, price ?, amount ? )`).post(id, name, price, amount);
export const UpdateProduct =(id, name, price, amount) => (`UPDATE product(VALUE id ?, name ?, price ?, amount ? )`).put(id, name, price, amount);
export const DeleteProduct =(id) => (`DELETE * WHERE id`).put(id);

