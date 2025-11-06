import React from 'react';
import {BrowserRouter, Link, Route, Routes} from 'react-router-dom';
import UsersPage from "./components/users/UsersPage";
import TodosPage from "./components/todos/TodosPage";
import UserItemPage from "./components/users/UserItemPage";
import TodoItemPage from "./components/todos/TodoItemPage";

const App = () => {
    return (
        <BrowserRouter>
            <div>
                <Link to='/users'>Пользователи</Link>
                <Link to='/todos'>Список дел</Link>
            </div>
            <Routes>
                <Route path="/users" element={ <UsersPage/> } />
                <Route path="/users/:id" element={ <UserItemPage/> } />
                <Route path="/todos" element={ <TodosPage/> } />
                <Route path="/todos/:id" element={ <TodoItemPage/> } />
            </Routes>
        </BrowserRouter>
    )
};

export default App;