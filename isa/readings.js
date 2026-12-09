/* Readings per section, written in the notation of the course slides (2025/26).
   Each entry: [subsection title, HTML]. Anchors are r<section>-<index>. */
ISA.R = {};
{
const R = String.raw;

ISA.R[1] = [
['Strain concept', R`<p>In the slides a body is loaded and every point P moves to P*. Strain compares a small segment before and after the motion, assuming <b>infinitesimal strain</b>: the initial and final geometry are taken as the same for writing equilibrium.</p>
<p><b>Longitudinal (unit) strain</b> of the direction PQ:</p>
\[\varepsilon_c=\lim_{PQ\to0}\frac{P^*Q^*-PQ}{PQ}\]
<p><b>Shear strain</b> is the loss of the right angle between two segments PQ and PR that were perpendicular:</p>
\[\gamma=\lim_{Q,R\to P}\left(\widehat{RPQ}-\widehat{R^*P^*Q^*}\right)\]
<p>For a bar of length \(l_0\) that becomes \(l_0+\Delta l\), \(\varepsilon=\Delta l/l_0\); at a point, \(\varepsilon_x=du/dx\).</p>`],
['Displacement field and the strain tensor [D]', R`<p>The displacement vector \(\vec u=(u_x,u_y,u_z)\) is a field. A small segment \(d\vec r\) at P becomes</p>
\[d\vec r^{\,*}=d\vec r+[W]\cdot d\vec r+[D]\cdot d\vec r\]
<p>The gradient of \(\vec u\) splits into a <b>rotation tensor</b> \([W]\) (antisymmetric, rigid rotation) and the <b>strain tensor</b> \([D]\) (symmetric, change of shape):</p>
\[\omega_{ij}=\tfrac12\left(u_{i,j}-u_{j,i}\right),\qquad D_{ij}=\tfrac12\left(u_{i,j}+u_{j,i}\right)\]
\[[D]=\begin{pmatrix}\varepsilon_{xx}&\varepsilon_{xy}&\varepsilon_{xz}\\\varepsilon_{xy}&\varepsilon_{yy}&\varepsilon_{yz}\\\varepsilon_{xz}&\varepsilon_{yz}&\varepsilon_{zz}\end{pmatrix},\qquad \varepsilon_{xy}=\tfrac12\gamma_{xy}\]
<p>Watch the factor ½: the tensor holds \(\varepsilon_{xy}\), the engineering shear strain is \(\gamma_{xy}=2\varepsilon_{xy}\).</p>`],
['Strain vector on a direction', R`<p>For a unit direction \(\vec n\), the <b>strain vector</b> is \(\vec\varepsilon=[D]\cdot\vec n\) (\(\varepsilon_i=\varepsilon_{ij}n_j\)). Its projection on \(\vec n\) is the unit elongation of that direction, and the rest is half the shear strain:</p>
\[\varepsilon_n=\vec\varepsilon\cdot\vec n,\qquad \tfrac12\gamma=\sqrt{\varepsilon^2-\varepsilon_n^2}\]
<p>Exams ask for this often: build \(\vec n\) from the direction cosines, multiply, then project.</p>`],
['Strain transformation law', R`<p>If \([R]\) holds, by columns, the unit vectors of the new axes x′y′z′ written in the old axes, then</p>
\[[D]=[R]\cdot[D^*]\cdot[R]^T,\qquad [D^*]=[R]^T\cdot[D]\cdot[R]\]
<p>In the plane, for a rotation θ, this gives \(\varepsilon_{x'}=\frac{\varepsilon_{xx}+\varepsilon_{yy}}2+\frac{\varepsilon_{xx}-\varepsilon_{yy}}2\cos2\theta+\varepsilon_{xy}\sin2\theta\). Strain-gauge rosettes use it in reverse: three measured elongations give \(\varepsilon_{xx},\varepsilon_{yy},\varepsilon_{xy}\).</p>`],
['Principal strains and invariants', R`<p>A principal direction is one where the strain vector is parallel to \(\vec n\): \(\vec\varepsilon=\varepsilon\cdot\vec n\), so there is no distortion. The principal strains solve the characteristic equation</p>
\[-\varepsilon^3+I_1^\varepsilon\varepsilon^2-I_2^\varepsilon\varepsilon+I_3^\varepsilon=0\]
\[I_1^\varepsilon=\varepsilon_{xx}+\varepsilon_{yy}+\varepsilon_{zz},\quad I_2^\varepsilon=\varepsilon_{xx}\varepsilon_{yy}+\varepsilon_{yy}\varepsilon_{zz}+\varepsilon_{zz}\varepsilon_{xx}-\varepsilon_{yz}^2-\varepsilon_{zx}^2-\varepsilon_{xy}^2,\quad I_3^\varepsilon=|D|\]
<p>\(I_1^\varepsilon\) is the <b>volumetric strain</b> \(\Delta V/V\). Invariants do not change with the axes, which is the quickest way to tell whether two tensors describe the same state.</p>`],
['Compatibility equations', R`<p>Six strain components come from only three displacements, so they cannot be arbitrary. They must satisfy the compatibility equations, for example</p>
\[\frac{\partial^2\varepsilon_{xx}}{\partial y^2}+\frac{\partial^2\varepsilon_{yy}}{\partial x^2}=\frac{\partial^2\gamma_{xy}}{\partial x\,\partial y}\]
<p>and five more of the same family. A strain field that is linear in x, y, z always satisfies them. If a field fails them, no continuous displacement field produces it: the material would open gaps or overlap.</p>`]
];

ISA.R[2] = [
['Stress vector', R`<p>Cut the body by a plane π through P with unit normal \(\vec n\). The force per unit area on that plane is the <b>stress vector</b> \(\vec\sigma\). It splits into a normal and a tangential part:</p>
\[\sigma_n=\vec\sigma\cdot\vec n,\qquad \tau=\sqrt{\sigma^2-\sigma_n^2}\]
<p>The stress vector depends on the point and on the orientation of the plane.</p>`],
['Stress tensor [T]', R`<p>Nine components on the faces of a cube define the state at a point. With direction cosines \(\vec n=(l,m,n)\):</p>
\[\begin{pmatrix}\sigma_x^*\\\sigma_y^*\\\sigma_z^*\end{pmatrix}=\begin{pmatrix}\sigma_x&\tau_{xy}&\tau_{zx}\\\tau_{xy}&\sigma_y&\tau_{yz}\\\tau_{xz}&\tau_{yz}&\sigma_z\end{pmatrix}\begin{pmatrix}l\\m\\n\end{pmatrix}\]
<p>Moment equilibrium of the cube makes \([T]\) symmetric (\(\tau_{xy}=\tau_{yx}\)), so there are six independent components.</p>`],
['Stress equations of equilibrium', R`<p>Force equilibrium of a differential element, with body forces per unit volume X, Y, Z:</p>
\[X+\frac{\partial\sigma_x}{\partial x}+\frac{\partial\tau_{xy}}{\partial y}+\frac{\partial\tau_{zx}}{\partial z}=0\]
<p>and the same for y and z. On the surface of the solid, the stress vector must equal the applied traction \((f_x,f_y,f_z)\): \(f_x=\sigma_x l+\tau_{xy}m+\tau_{xz}n\), and so on.</p>`],
['Stress transformation law', R`<p>Same law as for strains: \([T]=[R]\cdot[T^*]\cdot[R]^T\) and \([T^*]=[R]^T\cdot[T]\cdot[R]\). In the plane, for the face rotated θ from x,</p>
\[\sigma_{x'}=\frac{\sigma_x+\sigma_y}2+\frac{\sigma_x-\sigma_y}2\cos2\theta+\tau_{xy}\sin2\theta,\quad \tau_{x'y'}=-\frac{\sigma_x-\sigma_y}2\sin2\theta+\tau_{xy}\cos2\theta\]
<p>Exams often add a known state to a second state given on rotated axes: rotate the second one to x, y first, then add component by component.</p>`],
['Principal stresses and invariants', R`<p>A principal plane carries no shear: \(\vec\sigma=\sigma\cdot\vec n\), so \(([T]-\sigma[I])\cdot\vec n=\vec 0\). Non-trivial solutions need</p>
\[\sigma^3-I_1\sigma^2+I_2\sigma-I_3=0\]
\[I_1=\sigma_x+\sigma_y+\sigma_z,\quad I_2=\sigma_x\sigma_y+\sigma_y\sigma_z+\sigma_z\sigma_x-\tau_{yz}^2-\tau_{zx}^2-\tau_{xy}^2,\quad I_3=|T|\]
<p>The roots are ordered \(\sigma_I\ge\sigma_{II}\ge\sigma_{III}\) with directions \(\vec n_I,\vec n_{II},\vec n_{III}\). The hydrostatic stress is \(I_1/3\).</p>`],
['Stationary stresses: maximum shear', R`<p>The maximum normal stress is the largest principal stress. The stationary shear stresses act on the planes that bisect pairs of principal planes:</p>
\[\tau=\frac{\sigma_{II}-\sigma_{III}}2,\quad \tau=\frac{\sigma_I-\sigma_{III}}2,\quad \tau=\frac{\sigma_I-\sigma_{II}}2\]
<p>The absolute maximum is \((\sigma_I-\sigma_{III})/2\). In plane stress do not forget that the third principal stress is zero.</p>`],
['Mohr representation', R`<p>Each plane through P is a point \((\sigma_n,\tau)\). For the three principal pairs the points lie on three circles; all admissible points lie between the largest circle and the two smaller ones. The plane construction is studied in Section 6.</p>`]
];

ISA.R[3] = [
['Hyperelastic behaviour', R`<p>An elastic material stores the work of the loads as strain energy and gives it back on unloading. If the stresses derive from a strain-energy density \(U(\varepsilon_{ij})\), \(\sigma_{ij}=\partial U/\partial\varepsilon_{ij}\), the material is <b>hyperelastic</b>. Linear elasticity is the special case where U is quadratic.</p>`],
['Linear elastic behaviour', R`<p>Stress is a linear function of strain through the stiffness tensor:</p>
\[\sigma_{ij}=C_{ijkl}\cdot\varepsilon_{kl}\]
<p>Symmetry of stress, of strain and of the energy reduce the 81 constants to 21 for the most general (anisotropic) material.</p>`],
['Material symmetries', R`<p>Planes of symmetry in the material reduce the number of constants: monoclinic 13, orthotropic 9 (composites, wood), transversely isotropic 5 (a unidirectional ply), <b>isotropic 2</b>. For the isotropic case the matrix has \(C_{11}\), \(C_{12}\) and \(C_{11}-C_{12}\) on the shear terms (multiplying \(\gamma/2\)).</p>`],
['Hooke\'s law and Lamé equations', R`<p><b>Hooke</b> (strains from stresses):</p>
\[\varepsilon_x=\frac{\sigma_x}E-\frac\nu E\left(\sigma_y+\sigma_z\right),\qquad \gamma_{xy}=\frac{\tau_{xy}}G\]
<p><b>Lamé</b> (stresses from strains):</p>
\[\sigma_x=2G\varepsilon_x+\lambda\left(\varepsilon_x+\varepsilon_y+\varepsilon_z\right),\qquad \tau_{xy}=2G\varepsilon_{xy}\]
<p>Use Hooke when the stresses are known, Lamé when strains or displacements are imposed (confined blocks, rigid walls).</p>`],
['Physical meaning of the constants', R`\[G=\frac E{2(1+\nu)},\qquad \lambda=\frac{\nu E}{(1+\nu)(1-2\nu)},\qquad K=\frac E{3(1-2\nu)}\]
<p>Positive energy requires \(E>0\), \(G>0\), \(K>0\) and \(0<\nu<\tfrac12\) (for real isotropic materials; \(\lambda>0\) in practice). At \(\nu=0.5\) the material is incompressible: \(K=\lambda=\infty\), \(G=E/3\). With \(\nu=0.25\), \(\lambda=G\) and \(E=\tfrac32K\).</p>`]
];

ISA.R[4] = [
['Variables and equations available', R`<p>The unknowns are the stress tensor [T] (6), the strain tensor [D] (6) and the displacements \(\vec u\) (3): 15 functions. The equations are 3 of equilibrium, 6 of kinematics (strain–displacement) and 6 constitutive (Hooke): also 15. Compatibility is automatic if you start from displacements.</p>
<p>The data are the body forces \(\vec f_v\), the surface tractions \(\vec t_\Omega\) and the imposed displacements \(\vec u^{\,o}\).</p>`],
['Boundary conditions', R`<p>On every part of the boundary one quantity of each pair (force, displacement) must be known:</p>
<ul><li><b>Neumann</b>: tractions given, \([T]\cdot\vec n=\vec t_\Omega\).</li><li><b>Dirichlet</b>: displacements given, \(\vec u=\vec u^{\,o}\).</li><li><b>Mixed</b>: some components of each, for example a roller (normal displacement zero, tangential traction zero).</li></ul>`],
['Contact conditions', R`<p>Where two bodies touch: without friction, the normal displacements are equal, the normal stresses are equal and compressive, and the tangential stresses are zero. With friction, the tangential stress is limited by \(\mu\) times the normal pressure. A rigid wall that a block reaches during loading changes the boundary condition from free to imposed displacement: this is a classic exam twist.</p>`],
['Formulation in displacements (Navier)', R`<p>Substitute Lamé into equilibrium and write strains through \(\vec u\): three equations in \(u_x,u_y,u_z\) (Navier equations). Natural when displacements are imposed on the boundary.</p>`],
['Formulation in stresses (Michell–Beltrami)', R`<p>Unknowns are the six stresses: equilibrium plus compatibility written in stresses through Hooke (Michell–Beltrami). Natural when tractions are given everywhere.</p>`],
['General principles', R`<p><b>Superposition</b>: in linear elasticity with small strains, the response to the sum of loads is the sum of the responses. <b>Uniqueness</b> (Kirchhoff): the solution is unique. <b>Saint-Venant</b>: two statically equivalent load systems produce the same stresses far enough from where they are applied, which justifies replacing real supports and loads by their resultants.</p>`]
];

ISA.R[5] = [
['Yield criterion', R`<p>A failure (yield) criterion is a function of the stress state that reaches a limit when the material stops behaving elastically. For an isotropic material it can depend only on the invariants:</p>
\[f\left(I_1,I_2,I_3,\sigma_e\right)=0\]
<p>where \(\sigma_e\) is the yield stress from a tensile test. Plotted in the space of principal stresses (Haigh–Westergaard), each criterion is a surface; inside it the material is elastic.</p>`],
['Tresca (maximum shear stress)', R`<p>Yield starts when the maximum shear stress reaches the value it has in the tensile test at yield, \(\sigma_e/2\):</p>
\[\left|\sigma_1-\sigma_2\right|<\sigma_e,\quad \left|\sigma_1-\sigma_3\right|<\sigma_e,\quad \left|\sigma_2-\sigma_3\right|<\sigma_e\]
<p>In the \(\sigma_1\)–\(\sigma_2\) plane (plane stress) the safe region is a hexagon.</p>`],
['Von Mises–Hencky–Nadai', R`<p>Yield starts when the distortion energy reaches its tensile value. With the deviatoric invariant \(I_2^d\):</p>
\[-I_2^d<\frac{\sigma_e^2}3\iff\left(\sigma_1-\sigma_2\right)^2+\left(\sigma_2-\sigma_3\right)^2+\left(\sigma_3-\sigma_1\right)^2\le2\sigma_e^2\]
\[\left(\sigma_{xx}-\sigma_{yy}\right)^2+\left(\sigma_{yy}-\sigma_{zz}\right)^2+\left(\sigma_{zz}-\sigma_{xx}\right)^2+6\left(\tau_{xy}^2+\tau_{yz}^2+\tau_{xz}^2\right)\le2\sigma_e^2\]
<p>The plane-stress locus is an ellipse that passes through the corners of the Tresca hexagon; Tresca is always the more conservative of the two.</p>`],
['Other criteria', R`<p><b>Rankine–Lamé</b> (maximum normal stress, brittle materials): \(|\sigma_i|<\sigma_e\). <b>Saint Venant</b> (maximum strain): \(|\sigma_1-\nu(\sigma_2+\sigma_3)|<\sigma_e\). <b>Beltrami</b> (total strain energy): \(I_1^2+2(1+\nu)I_2<\sigma_e^2\).</p>`],
['Safety factor', R`<p>The working (limit) stress is the ultimate value divided by the safety factor n:</p>
\[\sigma_{LIM}=\frac{\sigma_{ULT}}n\le\sigma_{ULT}\]
<p>It covers limitations of the model, scatter in material properties and fabrication, emergency conditions and load variation. In aeronautics FAR Part 25 §25.303 sets 1.5; research aircraft use about 1.2; composite sailplanes 1.75. For a given state, \(n=\sigma_e/\sigma_{eq}\) with the equivalent stress of the criterion chosen.</p>`]
];

ISA.R[6] = [
['Plane strain', R`<p>A long prismatic body loaded uniformly along z (a dam, a long tube) has \(\varepsilon_{zz}=\gamma_{xz}=\gamma_{yz}=0\). Hooke then gives a stress along z that is not zero:</p>
\[\varepsilon_{zz}=\frac{\sigma_z}E-\frac\nu E\left(\sigma_{xx}+\sigma_{yy}\right)=0\Rightarrow\sigma_z=\nu\left(\sigma_{xx}+\sigma_{yy}\right)\]
\[\varepsilon_{xx}=\frac{\sigma_{xx}}E-\frac\nu E\left(\sigma_{yy}+\sigma_{zz}\right),\qquad \gamma_{xy}=\frac{\tau_{xy}}G\]
<p>Compatibility in stresses: \(\nabla^2(\sigma_{xx}+\sigma_{yy})=-\frac1{1-\nu}\nabla\cdot\vec f_v\).</p>`],
['Plane stress', R`<p>A thin plate loaded in its plane has \(\sigma_{zz}=\tau_{xz}=\tau_{yz}=0\). The plate changes thickness:</p>
\[\varepsilon_{xx}=\frac{\sigma_{xx}}E-\frac\nu E\sigma_{yy},\qquad \varepsilon_{zz}=-\frac\nu E\left(\sigma_{xx}+\sigma_{yy}\right),\qquad \gamma_{xy}=\frac{\tau_{xy}}G\]
<p>Compatibility in stresses: \(\nabla^2(\sigma_{xx}+\sigma_{yy})=-(1+\nu)\nabla\cdot\vec f_v\). Aircraft skins and the ice-sheet type of exam problem are plane stress.</p>`],
['Plane elasticity solutions', R`<p>With no body forces, both cases reduce to the same equation, so a solution of one problem is a solution of the other after changing the elastic constants. This is why in-plane stresses in plane problems do not depend on E and ν when only tractions are applied.</p>`],
['Mohr circle in plane elasticity', R`<p>Plot \(\sigma_n\) horizontally and \(\tau\) vertically. The x face is the point \((\sigma_{xx},-\tau_{xy})\) and the y face is \((\sigma_{yy},\tau_{xy})\); the segment between them is a diameter. The centre is at</p>
\[p=\frac{\sigma_{xx}+\sigma_{yy}}2,\qquad R=\sqrt{\left(\frac{\sigma_{xx}-\sigma_{yy}}2\right)^2+\tau_{xy}^2}\]
<p>A plane rotated α in the element is found by turning <b>2α</b> on the circle; the principal planes are at \(2\theta_o\). The same construction works for strains with axes \(\varepsilon\) and \(\gamma/2\) and points \((\varepsilon_{xx},-\varepsilon_{xy})\), \((\varepsilon_{yy},\varepsilon_{xy})\).</p>`]
];

ISA.R[7] = [
['Degrees of freedom and links', R`<p>A rigid body in the plane has 3 degrees of freedom (two translations and one rotation): this is the number of <b>external degrees of freedom</b>, EDOF = 3. Supports are <b>external links</b>: a roller removes 1, a pinned support 2, a clamp 3. Hinges and joints between bars are <b>internal links</b>.</p>`],
['External degree of static indeterminacy', R`<p>The number of reactions that equilibrium alone cannot give:</p>
\[EDSI=R-EDOF\]
<p>with R the number of reactions (external constraints).</p>`],
['Internal degree of static indeterminacy', R`<p>The number of internal links minus the internal degrees of freedom:</p>
\[IDSI=IL-IDOF\]
<p>A hinge that joins n bars provides \(IL=2(n-1)\) links. With b bars, \(IDOF=3b-3\). IDSI &lt; 0 means the structure is internally unstable (partially linked). Example from the slides: four bars joined by four hinges, \(IL=4[2(2-1)]=8\), \(IDOF=3\cdot4-3=9\), \(IDSI=-1\).</p>`],
['Global degree of static indeterminacy', R`\[DSI=EDSI+IDSI\]
<p>DSI &lt; 0: mechanism (unstable). DSI = 0: isostatic, reactions from statics. DSI &gt; 0: hyperstatic, you need DSI extra equations of compatibility (Section 12). A negative EDSI or IDSI can never be compensated by a positive one if the missing restraint is in the wrong place: always check stability, not only the count.</p>`],
['Computation of reactions', R`<p>For an isostatic plane structure, three equations: \(\sum F_x=0\), \(\sum F_y=0\), \(\sum M=0\) about a convenient point (usually a support, to remove unknowns). Each internal hinge adds one equation: the bending moment there is zero. Replace distributed loads by their resultant at the centroid of the load diagram.</p>`]
];

ISA.R[8] = [
['Prismatic part', R`<p>A beam (prismatic part) is generated by a plane section moving along a line, the <b>beam axis z</b>, through the centroid G of the section. The section axes are x and y. The slice between z and z+dz is the element we write equilibrium for.</p>`],
['External loads', R`<p>Loads per unit length along the axis come from body forces and surface tractions:</p>
\[\vec q(z)=\int_S\vec f_v\,dS+\int_\Gamma\vec f_\Omega\,dl,\qquad \vec m(z)=\int_S\vec r\wedge\vec f_v\,dS+\int_\Gamma\vec r\wedge\vec f_\Omega\,dl\]`],
['Internal forces', R`<p>The stresses on a section reduce at G to a resultant force \(\vec R=(Q_x,Q_y,N)\) and moment \(\vec M=(M_x,M_y,M_T)\): axial force N, shear forces \(Q_x,Q_y\), torque \(M_T\) and bending moments \(M_x,M_y\).</p>
\[N=\int_S\sigma_{zz}dS,\quad Q_x=\int_S\tau_{xz}dS,\quad Q_y=\int_S\tau_{yz}dS\]
\[M_x=\int_S\sigma_{zz}\,y\,dS,\quad M_y=-\int_S\sigma_{zz}\,x\,dS,\quad M_T=\int_S\left(\tau_{yz}x-\tau_{xz}y\right)dS\]`],
['Equilibrium equations', R`\[\frac{dQ_x}{dz}+q_x=0,\quad \frac{dQ_y}{dz}+q_y=0,\quad \frac{dN}{dz}+q_z=0\]
\[\frac{dM_x}{dz}-Q_y+m_x=0,\quad \frac{dM_y}{dz}+Q_x+m_y=0,\quad \frac{dM_T}{dz}+m_z=0\]
<p>Consequences you use when drawing diagrams: where there is no distributed load the shear is constant and the moment linear; under a uniform load the moment is a parabola; the moment is extreme where the shear is zero; a point load makes a jump in Q, a point moment makes a jump in M.</p>`]
];

ISA.R[9] = [
['Normal stress from bending', R`<p>In pure bending plane sections stay plane, so the longitudinal strain \(\varepsilon_{zz}\) is linear in y. With \(\sigma=E\cdot\varepsilon\), the stress is also linear in y and zero on the <b>neutral axis</b>, which passes through G:</p>
\[\sigma_z(y)=\frac{M_x\cdot y}{I_x}\]
<p>The largest value is at the fibre farthest from G: \(\sigma_{max}=M_x\,y_{max}/I_x=M_x/W\).</p>`],
['Axial force plus bending', R`<p>By superposition, an axial force adds a uniform stress:</p>
\[\sigma_z(y)=\frac NA+\frac{M_x\cdot y}{I_x}\]
<p>The neutral fibre moves away from G: \(\sigma_z(y_{fn})=0\Rightarrow y_{fn}=-\frac{N\,I_x}{A\,M_x}\). The slides' example finds \(y_{fn}=-0.416h\) for a rectangle.</p>`],
['Shear stress: Colignon theory', R`<p>For a section symmetric about y loaded only by \(Q_y\), assume \(\tau_{yz}\) constant along each line y = const of width \(a_o(y)\). Equilibrium along z of the part \(A_1^*\) above that line gives</p>
\[\tau_{yz}(y)=\frac{Q_y}{a_o(y)}\cdot\frac{m_{e_x}^{A_1^*}(y)}{I_x},\qquad m_{e_x}^{A_1^*}(y)=\int_{A_1^*}y\,dS\]
<p>For a rectangle b×h this is a parabola with \(\tau_{max}=\frac32\frac{Q_y}{bh}\) at the neutral axis. In I-sections the web carries almost all the shear, and the stress jumps where the width changes from flange to web.</p>`]
];

ISA.R[10] = [
['Saint-Venant theory (displacement approach)', R`<p>Under a torque \(M_T\) each section rotates by an angle that grows linearly along the axis: \(\phi=\omega z\), with ω the <b>unit rotation</b> (twist per unit length). Sections may also warp out of plane:</p>
\[u_x=-\omega zy,\quad u_y=\omega zx,\quad u_z=\omega\Psi(x,y)\]
\[\tau_{xz}=G\omega\left(\frac{\partial\Psi}{\partial x}-y\right),\qquad \tau_{yz}=G\omega\left(\frac{\partial\Psi}{\partial y}+x\right)\]
<p>The free lateral surface needs \(\tau_{xz}n_x+\tau_{yz}n_y=0\), that is \(\frac{d\Psi}{dn}=x\,n_y-y\,n_x\).</p>`],
['Coulomb model: circular sections', R`<p>For circular sections there is no warping (\(\Psi=0\)) and the shear stress is tangential and proportional to r. For a tube of radii \(R_1<R_2\):</p>
\[J=\int_A\left(x^2+y^2\right)dA=\tfrac12\pi\left(R_2^4-R_1^4\right),\qquad \omega=\frac{M_T}{GJ},\qquad \tau=\frac{M_T}{J}r\]
<p>The maximum is on the outer surface. For a solid shaft set \(R_1=0\). The twist between two sections a length L apart is \(\phi=\omega L\).</p>`],
['Thin-walled closed sections (Bredt)', R`<p>In a thin closed tube the shear flow \(\tau e\) is constant around the wall. With \(S_m\) the area enclosed by the mid-line and e the local thickness:</p>
\[\tau=\frac{M_T}{2S_me},\qquad \omega=\frac{M_T}{4S_m^2G}\oint\frac{ds}e\]
<p>The twist is obtained by equating the work of the torque to the stored energy (density \(\tau^2/2G\)). The highest stress is where the wall is thinnest. Open thin sections are far weaker in torsion than closed ones of the same material.</p>`]
];

ISA.R[11] = [
['Internal forces and displacements', R`<p>Each section has a displacement \(\vec u\) and a rotation \(\vec\phi\). In local axes,</p>
\[\frac{d\phi_x}{dz}=\frac{M_x}{EI_x},\quad \frac{d\phi_y}{dz}=-\frac{M_y}{EI_y},\quad \frac{d\phi_z}{dz}=\frac{M_T}{GJ}\]
\[\frac{du_z^o}{dz}=\frac N{EA},\quad \frac{du_x^o}{dz}=\frac{Q_x}{GA_{cx}}+\phi_y,\quad \frac{du_y^o}{dz}=\frac{Q_y}{GA_{cy}}-\phi_x\]
<p>\(A_c\) is the shear area. In slender beams the shear term is small and is usually neglected.</p>`],
['Navier–Bresse formulas for straight beams', R`<p>Integrating from a section A to a section B of a straight plane beam (\(\theta=\phi_x\), \(v=u_y\), \(w=u_z\), \(M=M_x\), \(Q=Q_y\)):</p>
\[\theta_B=\theta_A-\int_A^B\frac M{EI}dz\]
\[v_B=v_A+\theta_A\left(z_B-z_A\right)+\int_A^B\frac Q{GA_c}dz-\int_A^B\frac M{EI}\left(z_B-z\right)dz\]
\[w_B=w_A+\int_A^B\frac N{EA}dz\]
<p>The integrals are areas and first moments of the M/EI diagram (Mohr's theorems): the first is the area of the diagram between A and B; the second is that area times the distance from its centroid to B.</p>`],
['Procedure in exam problems', R`<p>1) Reactions. 2) Bending moment diagram \(M_x(z)\). 3) Choose A where θ and v are known (a clamp) or unknowns you can find (a pinned end: v = 0, θ unknown). 4) Write Navier–Bresse to a point where v is known to get \(\theta_A\). 5) Write it again to the point you want. Split the M diagram into triangles and rectangles to integrate.</p>`]
];

ISA.R[12] = [
['Hyperstatic systems', R`<p>A structure with DSI &gt; 0 has more unknown reactions than equilibrium equations. The extra equations come from compatibility of displacements, written with Navier–Bresse.</p>`],
['Force method', R`<p>1) Find the degree of indeterminacy. 2) <b>Select redundants</b> (as many reactions as the DSI) and remove their restraints: the result is a <b>primary determinate structure</b>, which must be stable and admissible. 3) Load the primary structure with the external loads (Stage I) and, separately, with each redundant (Stage II). 4) Impose that the total displacement at each removed restraint equals the real one (usually zero). In the force method the primary unknowns are forces.</p>`],
['Application to hyperstatic beams', R`<p>Slides' example: beam AB, roller at A, clamp at B, moment M applied at A, length L. Take \(V_A\) as redundant: the primary structure is a cantilever clamped at B.</p>
\[v_A=0=v_{A,I}+v_{A,II}=-\frac{ML^2}{2EI}+\frac{V_AL^3}{3EI}\Rightarrow V_A=\frac{3M}{2L}\]
<p>Statics then gives \(H_B=0\), \(V_B=-\frac{3M}{2L}\), \(M_B=\frac M2\). Typical stage results: cantilever with tip load P, \(v=PL^3/3EI\), \(\theta=PL^2/2EI\); with tip moment M, \(v=ML^2/2EI\), \(\theta=ML/EI\); with uniform load q, \(v=qL^4/8EI\); simply supported with end moment M, \(\theta_{near}=ML/3EI\), \(\theta_{far}=ML/6EI\).</p>`],
['Continuous beams', R`<p>For a beam over several supports, cut it at the intermediate supports and take the bending moments there as redundants. Each cut must keep equal rotation on both sides: \(\theta_{left}=\theta_{right}\). With the end-moment formulas above, each support gives one equation (the three-moment idea).</p>`]
];
}
