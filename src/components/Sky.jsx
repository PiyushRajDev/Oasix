import React, { useEffect, useRef } from 'react';

const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

/* Heat spiralling into the sun. `r` is 1 at the sun's rim. */
const FRAG = `
precision mediump float;
uniform vec2 size; uniform float sun, time, pull, gulp;
float hash(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){
  vec2 p=(gl_FragCoord.xy-size*.5)/sun;
  float r=length(p), a=atan(p.y,p.x), d=log(max(r,.2));
  float s=a+d*1.9-time*.12;
  vec3 q=vec3(cos(s)*2.6,sin(s)*2.6,d*2.2+time*(.35+pull*1.6));
  float n=noise(q*1.5)*.6+noise(q*3.4+4.)*.3+noise(q*vec3(7.,7.,2.)+9.)*.2;
  float near=smoothstep(2.6,.9,r);
  float ring=sin((r-1.)*9.-gulp*9.)*exp(-(r-1.)*2.2)*(1.-gulp)*.1;
  float h=clamp(n*.72+near*.5-.2+ring,0.,1.);
  vec3 c=mix(vec3(.23,.03,.09),vec3(.66,.08,.13),smoothstep(.08,.42,h));
  c=mix(c,vec3(1.,.29,.12),smoothstep(.38,.66,h));
  c=mix(c,vec3(1.,.56,.3),smoothstep(.7,.98,h));
  gl_FragColor=vec4(c,1.);
}`;

const build = (gl) => {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, 'a');
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'a'), 2, gl.FLOAT, false, 0, 0);
  return Object.fromEntries(['size', 'sun', 'time', 'pull', 'gulp'].map((name) => [name, gl.getUniformLocation(program, name)]));
};

/* Without WebGL the CSS gradient behind the canvas is what shows.
   `state` is a ref shared with the flood: { sun, pull, gulpAt }. */
export const Sky = ({ state, moving }) => {
  const ref = useRef(null);
  const clock = useRef(4);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    const at = gl && build(gl);
    if (!at) {
      canvas.hidden = true;
      return undefined;
    }
    let frame = 0;
    let last = performance.now();
    const scale = 0.5; // soft shapes, so half resolution is plenty

    const draw = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      clock.current += moving ? dt * (1 + state.current.pull * 3) : 0;
      gl.uniform2f(at.size, canvas.width, canvas.height);
      gl.uniform1f(at.sun, state.current.sun * scale);
      gl.uniform1f(at.time, clock.current);
      gl.uniform1f(at.pull, 0);
      gl.uniform1f(at.gulp, Math.min((now - state.current.gulpAt) / 900, 1));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (moving) frame = requestAnimationFrame(draw);
    };
    const resize = new ResizeObserver(() => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (!moving) requestAnimationFrame(draw);
    });
    resize.observe(canvas);
    if (moving) frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
    };
  }, [moving, state]);

  return <canvas ref={ref} className="sky" aria-hidden="true" />;
};
