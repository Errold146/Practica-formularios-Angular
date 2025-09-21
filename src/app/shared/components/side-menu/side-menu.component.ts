import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { reactiveRoutes } from '../../../reactive/reactive.routes';

interface MenuItem {
    title: string
    route: string
}

const reactiveItem = reactiveRoutes[0].children ?? []

@Component({
  selector: 'side-menu',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-menu.component.html',
})
export class SideMenuComponent {

    reactiveMenu: MenuItem[] = reactiveItem.filter(
        item => item.path !== '**'
    ).map( item => ({
        route: `reactive/${item.path}`,
        title: `${item.title}`
    }))

    authMenu: MenuItem[] = [
        {
            title: 'Registro',
            route: './auth'
        }
    ]

    countryMenu: MenuItem[] = [
        {
            title: 'Paises',
            route: './country'
        }
    ]
}
