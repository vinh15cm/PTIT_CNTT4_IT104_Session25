import React, { useState } from 'react'
const data=[
        {
            id:1,
            name:"Iphone16",
            price:15000
        },
        {
            id:2,
            name:"Iphone16",
            price:15000
        },
        {
            id:3,
            name:"Iphone16",
            price:15000
        },
    ]
export default function ProductManager() {
    const [products,setProducts] =useState<any>(data)
  return (
    <div>
      Trang quan li san pham
      <h1>Danh sach san pham</h1>
      <table border={1}>
        <thead>
            <tr>
                <th>STT</th>
                <th>Ten</th>
                <th>Gia</th>
                <th>Hanh Dong</th>
            </tr>
        </thead>
        <tbody>
            {products.map((item:any,index:number)=>{
                return(
                    <tr key={index}>
                        <td>{index+1}</td>
                        <td>{item.name}</td>
                        <td>{item.name}</td>
                        <td>{item.price}</td>
                        <td><button>Xem chi tiet</button></td>
                    </tr>
                )
            })}
        </tbody>
      </table>

    </div>
  )
}
