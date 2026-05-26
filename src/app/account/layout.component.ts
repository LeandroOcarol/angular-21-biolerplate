import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

import { AccountService } from '@app/_services';

@Component({ selector: 'app-account-layout', templateUrl: 'layout.component.html', standalone: false })
export class LayoutComponent implements OnInit {
    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private accountService: AccountService
    ) {}

    ngOnInit() {
        // redirect to home if already logged in, but allow public routes (reset-password, verify-email, forgot-password)
        if (this.accountService.accountValue && !this.isPublicRoute()) {
            this.router.navigate(['/']);
        }
    }

    private isPublicRoute(): boolean {
        return this.route.snapshot.firstChild?.data?.['public'] === true;
    }
}