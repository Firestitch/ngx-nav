import { NgClass, NgSwitch, NgSwitchCase, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, TemplateRef } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MatAnchor, MatFabAnchor, MatIconAnchor, MatMiniFabAnchor } from '@angular/material/button';

import { NavAction, NavActionType } from '../../models/nav-action.model';


/**
 * The link half of the nav actions. It is its own component because from Angular Material 20
 * MatAnchor is the same class as MatButton (and so on for the icon and fab pairs): a template that
 * uses both gets the class twice and Angular throws NG0300 on every button in it.
 */
@Component({
  selector: 'fs-nav-action-link',
  templateUrl: './nav-action-link.component.html',
  styles: [':host { display: contents; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    NgSwitch,
    NgSwitchCase,
    NgClass,
    NgTemplateOutlet,
    RouterLink,
    MatAnchor,
    MatIconAnchor,
    MatFabAnchor,
    MatMiniFabAnchor,
  ],
})
export class FsNavActionLinkComponent {

  @Input()
  public action: NavAction;

  @Input()
  public content: TemplateRef<unknown>;

  public NavActionType = NavActionType;

}
