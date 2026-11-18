import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { CV_UXUI } from '../../data/cv-uxui.data';
import { CONTACT } from '../../data/contact.data';

/** CV Diseñador UI/UX en formato hoja A4 editorial + descarga directa del PDF. */
@Component({
  selector: 'app-cv-uxui',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cv-uxui.component.html',
  styleUrls: ['./cv-uxui.component.css']
})
export class CvUxuiComponent implements OnInit {
  cv = CV_UXUI;
  contact = CONTACT;

  constructor(private titleService: Title, private meta: Meta) {}

  ngOnInit(): void {
    this.titleService.setTitle(`CV · ${this.cv.name} · Diseñador UI/UX`);
    this.meta.updateTag({ name: 'description', content: this.cv.summary });
  }

  shortUrl(url: string): string {
    return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
  }

  print(): void {
    window.print();
  }
}
