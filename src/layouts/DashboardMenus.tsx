import { NavLink } from "react-router-dom"
import { type IconType } from "react-icons";
import { IoHome } from "react-icons/io5";
import { FaUserShield } from "react-icons/fa";
import { TbMotorbikeFilled } from "react-icons/tb";
import { MdMiscellaneousServices } from "react-icons/md";

type MenuItemProps = {
  to: string
  icon: IconType 
  isOpen: boolean
  title: string
}
const MenuItem = ({to, icon: Icon, isOpen, title}: MenuItemProps ) => {

  return (
    <li className="mb-2 d-flex align-items-center gap-2">
      <NavLink
        to={to}
        replace
        className="text-decoration-none text-white d-flex justify-content-center align-items-center gap-2"
      >
        <Icon size={20} color="white" className="icon" />
        {isOpen && <span>{title}</span>}
      </NavLink>
    </li> 
  )
}
  
const DashboardMenus = ({isOpen}: {isOpen: boolean}) => {

  return (
    <nav>
      <ul className="list-unstyled ps-1 menus">
        <MenuItem to={'/dashboard/index'} isOpen={isOpen} title={'Index'} icon={IoHome} />
        <MenuItem to={'/dashboard/customers'} isOpen={isOpen} title={'Customers'} icon={FaUserShield} />
        <MenuItem to={'/dashboard/vehicles'} isOpen={isOpen} title={'Vehicles'} icon={TbMotorbikeFilled} />
        <MenuItem to={'/dashboard/services'} isOpen={isOpen} title={'Services'} icon={MdMiscellaneousServices} />

        {/* {(user?.role === 'ADMIN') && <MenuItem to={'/reports'} isOpen={isOpen} title={'Reports'} icon={TbReportSearch} />} */}
      </ul>
    </nav>
  )
}

export default DashboardMenus