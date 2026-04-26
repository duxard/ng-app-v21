import { Component, signal, resource } from '@angular/core';
import { httpResource } from '@angular/common/http';

interface Post {
  id: number;
  title: string;
  body: string;
}

@Component({
  selector: 'app-resource-demo',
  templateUrl: './resource-demo.component.html',
  styleUrl: './resource-demo.component.scss',
})
export class ResourceDemoComponent {
  // --- resource() ---
  postId = signal(1);

  postResource = resource<Post, number>({
    params: this.postId,
    loader: async ({ params: id }) => {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json() as Promise<Post>;
    },
  });

  // --- httpResource() ---
  // Re-fetches automatically when postId changes
  postHttp = httpResource<Post>(
    () => `https://jsonplaceholder.typicode.com/posts/${this.postId()}`
  );

  prevPost() {
    this.postId.update((id) => Math.max(1, id - 1));
  }

  nextPost() {
    this.postId.update((id) => Math.min(100, id + 1));
  }
}
