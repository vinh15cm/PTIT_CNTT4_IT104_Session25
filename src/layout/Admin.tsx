import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

export default function Admin() {
  return (
    <div>
      Trang quan li admin
      <NavLink to="/admin/user">Quan li nguoi dung</NavLink>
      <NavLink to="/admin/product">Quan li san pham</NavLink>
      <NavLink to="admin/order">Quan li hoa don</NavLink>
      <div className="header">
        Phan dau
      </div><hr />
      <Outlet></Outlet>
      <br />
      <div className="footer">
        Phan chan trang
      </div>
    </div>
  )
}
