import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink } from 'react-router-dom'
import zorvynIcon from '../icons/zorvynIcon2.png'
import { setRole, setTheme } from '../redux/appSlice.js'
import { selectRole, selectTheme } from '../redux/selectors.js'

const navItemClass = ({ isActive }) =>
  `text-base font-medium transition ${
    isActive ? 'text-[#9BE7C4]' : 'text-white/75 hover:text-white'
  }`

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const dispatch = useDispatch()
  const role = useSelector(selectRole)
  const theme = useSelector(selectTheme)

  const handleRoleChange = (value) => {
    dispatch(setRole(value))
  }

  const handleThemeChange = (value) => {
    dispatch(setTheme(value))
  }

  return (
    <header className="bg-[linear-gradient(120deg,#4F5D52_0%,#697565_36%,#76856C_66%,#8F9D84_100%)] px-5 py-5 shadow-[0_12px_35px_rgba(79,93,82,0.28)]">
      <div className="flex items-center justify-between gap-4">
        <div className="ml-3 flex items-center gap-3">
          <img
            src={zorvynIcon}
            alt="Zorvyn icon"
            className="h-7 w-7 rounded-lg object-cover shadow-[0_8px_20px_rgba(0,0,0,0.18)]"
          />
          <div className="flex flex-col">
            <h1 className="text-3xl font-semibold tracking-wide text-white">zorvyn</h1>
            <sub className="-mt-1 ml-16 text-xs text-white/80">fintech</sub>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((current) => !current)}
          className="rounded-lg border border-white/20 px-3 py-2 text-2xl leading-none text-white md:hidden"
        >
          {isMenuOpen ? 'x' : '\u2630'}
        </button>

        <div className="hidden flex-1 items-center justify-end gap-6 md:flex">
          <nav className="flex items-center gap-6">
            <NavLink to="/" className={navItemClass}>
              Home
            </NavLink>
            <NavLink to="/insights" className={navItemClass}>
              Insights
            </NavLink>
            <NavLink to="/transactions" className={navItemClass}>
              Transactions
            </NavLink>
            <NavLink to="/docs" className={navItemClass}>
              Docs
            </NavLink>
          </nav>

          <div className="role-toggle flex items-center rounded-full bg-white/15 p-1">
            <button
              type="button"
              onClick={() => handleRoleChange('viewer')}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                role === 'viewer'
                  ? 'bg-white text-[#697565]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              User
            </button>
            <button
              type="button"
              onClick={() => handleRoleChange('admin')}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                role === 'admin'
                  ? 'bg-white text-[#697565]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Admin
            </button>
          </div>

          <div className="role-toggle flex items-center rounded-full bg-white/15 p-1">
            <button
              type="button"
              onClick={() => handleThemeChange('light')}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                theme === 'light'
                  ? 'bg-white text-[#697565]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Light
            </button>
            <button
              type="button"
              onClick={() => handleThemeChange('dark')}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                theme === 'dark'
                  ? 'bg-white text-[#697565]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Dark
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen ? (
        <div className="mt-4 space-y-4 rounded-2xl bg-white/10 p-4 md:hidden">
          <nav className="flex flex-col gap-3">
            <NavLink
              to="/"
              className={navItemClass}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/insights"
              className={navItemClass}
              onClick={() => setIsMenuOpen(false)}
            >
              Insights
            </NavLink>
            <NavLink
              to="/transactions"
              className={navItemClass}
              onClick={() => setIsMenuOpen(false)}
            >
              Transactions
            </NavLink>
            <NavLink
              to="/docs"
              className={navItemClass}
              onClick={() => setIsMenuOpen(false)}
            >
              Docs
            </NavLink>
          </nav>

          <div className="role-toggle flex items-center rounded-full bg-white/15 p-1">
            <button
              type="button"
              onClick={() => handleRoleChange('viewer')}
              className={`flex-1 rounded-full px-4 py-2 text-sm font-medium transition ${
                role === 'viewer'
                  ? 'bg-white text-[#697565]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              User
            </button>
            <button
              type="button"
              onClick={() => handleRoleChange('admin')}
              className={`flex-1 rounded-full px-4 py-2 text-sm font-medium transition ${
                role === 'admin'
                  ? 'bg-white text-[#697565]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Admin
            </button>
          </div>

          <div className="role-toggle flex items-center rounded-full bg-white/15 p-1">
            <button
              type="button"
              onClick={() => handleThemeChange('light')}
              className={`flex-1 rounded-full px-4 py-2 text-sm font-medium transition ${
                theme === 'light'
                  ? 'bg-white text-[#697565]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Light
            </button>
            <button
              type="button"
              onClick={() => handleThemeChange('dark')}
              className={`flex-1 rounded-full px-4 py-2 text-sm font-medium transition ${
                theme === 'dark'
                  ? 'bg-white text-[#697565]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Dark
            </button>
          </div>
        </div>
      ) : null}
    </header>
  )
}

export default Navbar
