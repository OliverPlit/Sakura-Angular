import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar/navbar';

@Component({
    selector: 'app-landingPage',
    standalone: true,
    imports: [CommonModule, NavbarComponent],
    template: `
    <section class="fontRaleway">
    <div>
        <app-navbar></app-navbar>
    </div>
        <h1>SAKURA RAMEN</h1>
            <h2>BEST RAMEN IN TOWN</h2>
    </section>`,
    styleUrls: ['./landingPage.components.scss']
})

export class LandingPageComponent {


}