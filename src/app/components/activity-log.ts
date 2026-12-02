import { Component, Input } from '@angular/core';
import { ActivityEntry } from '../simulator/robot.model';

@Component({
  selector: 'app-activity-log',
  templateUrl: './activity-log.html',
})
export class ActivityLog {
  @Input() notice = '';
  @Input() history: ActivityEntry[] = [];
}
