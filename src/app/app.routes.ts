import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Teams } from './pages/teams/teams';
import { TeamDetail } from './team-detail/team-detail';

export const routes: Routes = [
    { path: "" ,component: Home},
    { path: "about", component: About },
    { path: "teams", component: Teams },
    { path: "contact", component: Contact },
    { path: "team-detail/:id", component: TeamDetail}
    
];
