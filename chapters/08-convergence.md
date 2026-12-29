# Chương 8 · Hệ rời rạc, ổn định và hội tụ

[Mục lục](../README.md) · [Văn bản Raw](https://raw.githubusercontent.com/stoanhoc-07/fuzzy-transform-volterra/main/chapters/08-convergence.md) · [Nguồn](../references.md)

| Buổi | Câu hỏi chính | Tự dựng lại | Vận dụng |
|---|---|---|---|
| [1](#buoi-8-1) | Giải hệ có khuếch đại nhiễu không? | Khử số nút trong cận nghịch đảo. | Với $M=2,\ell=1,\lambda=3$, tìm $n$ nhỏ nhất để $q\le1/2$. |
| [2](#buoi-8-2) | Sai số còn lại do đâu? | Thêm bớt tổng hình thang và tách ba sai số. | Xét nguồn $g(t)=2t$ trong P4, tìm cận dưới tại 0. |

<a id="buoi-8-1"></a>

## Hai điều kiện để tin vào nghiệm số

Nếu đưa dữ liệu đúng vào hệ mà chỉ sai một lượng nhỏ, liệu giải hệ có bảo đảm thu được nghiệm gần đúng? Hệ vô hướng $hx=h$ có nghiệm 1 nhưng thay vế phải bằng $2h$ cho nghiệm 2, dù nhiễu chỉ bằng $h$. Cần xét cả phần dư và mức khuếch đại của nghịch đảo.

<a id="def-stable"></a>

**Định nghĩa 8.1 · Ba câu hỏi khác nhau**

Xét $B_h\mathbf U_h=\mathbf G_h$ và vectơ so sánh $\mathbf z_h$. **Nhất quán trên vectơ so sánh** nghĩa là $\|B_h\mathbf z_h-\mathbf G_h\|_\infty\to0$. **Ổn định đều** đòi tồn tại $C,h_0$ để hệ khả nghịch và $\|B_h^{-1}\|_\infty\le C$ trên mọi lưới $h<h_0$. **Hội tụ đều của nghiệm tái tạo** đòi $\|R_h\mathbf U_h-u\|_\infty\to0$. Cần ghi cách chọn $\mathbf z_h$ vì hai vectơ mẫu và trung bình khác nhau.

<a id="lem-three-error"></a>

**Bổ đề 8.1 · Từ phần dư tới sai số hàm**

Với mọi $\mathbf z_h$ và $B_h$ khả nghịch,

$
\|u-u_h\|_\infty\le\|u-R_h\mathbf z_h\|_\infty+
\|R_h\|\|B_h^{-1}\|_\infty\|B_h\mathbf z_h-\mathbf G_h\|_\infty .
$

**Chứng minh.**

Vì $B_h\mathbf U_h=\mathbf G_h$ và $u_h=R_h\mathbf U_h$,

$
\begin{aligned}
B_h(\mathbf z_h-\mathbf U_h)&=B_h\mathbf z_h-\mathbf G_h,\\
u-u_h&=(u-R_h\mathbf z_h)+R_h(\mathbf z_h-\mathbf U_h)\\
&=(u-R_h\mathbf z_h)+R_hB_h^{-1}(B_h\mathbf z_h-\mathbf G_h).
\end{aligned}
$

Áp dụng bất đẳng thức tam giác rồi dùng $\|R_hB_h^{-1}\|\le\|R_h\|\|B_h^{-1}\|_\infty$.

$\square$

## Sáu bước của phương pháp

Ta dùng vectơ cột, $k$ trên $I^2$ và các tích phân thành phần chính xác. Đối chiếu Mục 5, (43)–(50) [[perfilieva2024volterra](../references.md#ref-perfilieva2024volterra), pp. 15-16].

| Bước | Thao tác thực hiện được |
|---|---|
| S1 | Chọn $n$, tính $h$, dựng $A_i$ và $P$. |
| S2 | Tính $\mathbf G=F_hg$ và $K_{ij}=F_{ij}[k]$. Giữ $\mathbf U_h$ làm ẩn. |
| S3 | Đặt phương trình gần đúng $R_h\mathbf U_h=R_h\mathbf G+\lambda R_hM_h\mathbf U_h$ theo (44). |
| S4 | So hệ số của các nón, chuyển (45) sang dạng cột (46). |
| S5 | Giải từ hàng 1 đến $n$, dùng (47) như biểu diễn lý thuyết. |
| S6 | Tái tạo $u_h=R_h\mathbf U_h$ theo (48). |

Vì $R_h$ đơn ánh, S3 tương đương chính xác với
<a id="eq-discrete-system"></a>

$
B_h\mathbf U_h=\mathbf G,\qquad B_h=\mathrm{Id}_n-\lambda M_h.
$

Phép gần đúng diễn ra khi lập S3 từ phương trình liên tục. Nếu áp dụng $F_h$ vào phương trình đúng ta chỉ có $F_hu=\mathbf G+\lambda F_h V_k u$. Để chuyển sang (46) phải thay $F_hV_k u$ bằng biểu thức ma trận. Không thể viện $F_hR_h=\mathrm{Id}_n$ để xóa bước này.

**Chi tiết dễ bỏ sót.** Ở trang 15, vế cuối của (50) trong PDF không lặp thừa số $h/2$ trước ma trận tam giác dưới. Chuyển vị không làm mất thừa số ấy. Ta giữ $h/2$ theo (18), (20), (46). Với $k=1$, tổng hàng cuối của $M_h$ phải là $b-a$.

<a id="prp-pivot"></a>

**Mệnh đề 8.1 · Điều kiện cần và đủ cho khả nghịch**

$B_h$ khả nghịch khi và chỉ khi $1-\lambda h K_{ii}/2\ne0$ với mọi $2\le i\le n$. Không có điều kiện này tại $i=1$.

**Chứng minh.**

Theo [Mệnh đề 7.5](07-operational-matrix.md#prp-causal), $B_h=\mathrm{Id}_n-\lambda M_h$ tam giác dưới. Khai triển định thức theo hàng đầu của từng ma trận con còn lại cho

$
\det B_h=\prod_{i=1}^n (1-\lambda K_{ii}p_{ii})
=1\cdot\prod_{i=2}^n(1-\lambda hK_{ii}/2).
$

Tích khác 0 khi và chỉ khi từng thừa số khác 0. Hàng đầu có $p_{11}=0$.

$\square$

<a id="p4-he"></a>

### P4 và phép thế tiến bằng tay

Lấy [cột nguồn](04-f-transform-1d.md#p4-nguon) và [ma trận diện tích](07-operational-matrix.md#p4-ma-tran). Với $\lambda=1$, $n=3$, $h=1/2$, [Hệ rời rạc](#eq-discrete-system) trở thành

$
\begin{pmatrix}
1&0&0\\-1/4&3/4&0\\-1/4&-1/2&3/4
\end{pmatrix}
\begin{pmatrix}U_1\\U_2\\U_3\end{pmatrix}
=\begin{pmatrix}1/6\\1/2\\5/6\end{pmatrix}.
$

Hàng đầu cho $U_1=1/6$. Hai hàng kế tiếp cho

$
U_2=\frac43\left(\frac12+\frac1{24}\right)=\frac{13}{18},\qquad
U_3=\frac43\left(\frac56+\frac1{24}+\frac{13}{36}\right)=\frac{89}{54}.
$

Vậy $u_h(0)=1/6$ trong khi $u(0)=0$. Sai lệch đã có ở nguồn trước phép thế tiến. Tổng quát, $G_1=(2/h)\int_0^h s(1-s/h)\,\mathrm ds=h/3$ nên $\|u-u_h\|_\infty\ge h/3$. Dù giải hệ chính xác đến đâu, phương pháp này trên P4 cũng không thể có sai số đều $O(h^2)$.

## Các khối đầu đóng kín và thế tiến

Đặt $\alpha=|\lambda|\|k\|_\infty$. Vì $|K_{ij}|\le\|k\|_\infty$, $\alpha h/2<1$ là đủ. Phương pháp thế tiến (*forward substitution*) dùng

$
U_i=\frac{G_i+\lambda\sum_{j<i}p_{ji}K_{ij}U_j}
{1-\lambda p_{ii}K_{ii}} .
$

Tại $i=1$ tổng rỗng. Giả sử đã giải đúng $i-1$ hàng, hàng $i$ chỉ còn một ẩn có hệ số khác 0. Giải nó không thay đổi các hàng cũ. Quy nạp chứng minh thuật toán.

<a id="prp-prefix"></a>

**Mệnh đề 8.2 · Tính đóng kín của khối đầu (T5)**

Nếu $B_h$ tam giác dưới khả nghịch, nghiệm của $m$ hàng và cột đầu với vế phải tương ứng bằng $m$ thành phần đầu của nghiệm hệ đầy đủ, $1\le m\le n$.

**Chứng minh.**

Trường hợp $m=n$ hiển nhiên. Với $m<n$, tách khối tại hàng và cột $m$,

$
\begin{pmatrix}B_{11}&0\\ B_{21}&B_{22}\end{pmatrix}
\begin{pmatrix}U^{(1)}\\ U^{(2)}\end{pmatrix}
=\begin{pmatrix}G^{(1)}\\ G^{(2)}\end{pmatrix}.
$

Vì $\det B_h=\det B_{11}\det B_{22}\ne0$, ta có

$
\begin{aligned}
U^{(1)}&=B_{11}^{-1}G^{(1)}, \\
U^{(2)}&=B_{22}^{-1}(G^{(2)}-B_{21}U^{(1)}).
\end{aligned}
$

Biểu thức thứ nhất độc lập với $G^{(2)}$, chứng minh tính chất T5.

$\square$

Hàng $i$ cần $i-1$ phép nhân và $i-1$ phép trừ nếu trừ lần lượt, rồi một phép chia. Cộng theo $i$ cho $n(n+1)/2$ phép nhân hoặc chia và $n(n-1)/2$ phép cộng hoặc trừ. Đây là cách đếm cho thế tiến tổng quát sau khi đã lập hệ.

![H8.1 · Ba khối đầu của cùng hệ tam giác cho đúng các tiền tố của nghiệm đầy đủ.](../assets/figs/ch08_fig01_dependency.svg)

<a id="exm-triangular"></a>

**Ví dụ 8.1 · Giải từng hàng với ba nút**

Chọn $g=k=1$, $\lambda=1$, ba nút trên đoạn đơn vị. Hàng đầu cho $U_1=1$. Hai hàng tiếp theo cho $U_2=(1+1/4)/(3/4)=5/3$ và $U_3=(1+1/4+5/6)/(3/4)=25/9$. Cắt sau hàng hai vẫn cho đúng $5/3$.

**Thử trên hình.** Thay lần lượt hàng cuối được giải và $\lambda$. Tại $n=3,\lambda=4$, hãy nhìn vào mẫu số trước khi tiếp tục. Thí nghiệm dùng $g=t$, còn ví dụ tính tay phía trên dùng $g=1$.

**Dự đoán.** Ở hàng đầu, đổi $\lambda$ có làm thay đổi giá trị nghiệm số không?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Viết hàng đầu của ma trận tích phân rồi so với trung bình nguồn.

## Grönwall rời rạc và hằng số ổn định

<a id="thm-stability"></a>

**Định lý 8.1 · Chặn nghịch đảo cho mọi khối đầu (T4)**

Cho $T$ tam giác dưới cấp $m$, $|T_{ij}|\le h\kappa$ nếu $j<i$, $|T_{ii}|\le h\kappa/2$. Đặt $q=|\lambda|h\kappa/2<1$ và $\theta=(1+q)/(1-q)$. Khi đó

$
\|(\mathrm{Id}_m-\lambda T)^{-1}\|_\infty\le \frac{\theta^{m-1}}{1-q}.
$

**Chứng minh.**

**Hệ so sánh.** Đặt $B=\mathrm{Id}_m-\lambda T$. Vì $|1-\lambda T_{ii}|\ge1-q>0$, $B$ khả nghịch. Với $B\mathbf x=\mathbf b$ và $\rho=\|\mathbf b\|_\infty$,

$
\begin{aligned}
(1-\lambda T_{ii})x_i&=b_i+\lambda\sum_{j<i}T_{ij}x_j,\\
(1-q)|x_i|&\le |b_i|+|\lambda|\sum_{j<i}|T_{ij}||x_j|\\
&\le \rho+2q\sum_{j<i}|x_j|.
\end{aligned}
$

Xác định $y_i$ bởi $(1-q)y_i=\rho+2q\sum_{j<i}y_j$. Ta có $|x_1|\le\rho/(1-q)=y_1$. Nếu $|x_j|\le y_j$ với $j<i$ thì $(1-q)|x_i|\le\rho+2q\sum_{j<i}y_j=(1-q)y_i$. Đây là phép quy nạp trong [Bổ đề 2.2](02-functional-analysis.md#lem-majorant).

**Giải hệ so sánh.** Trừ hai đẳng thức liên tiếp,

$
\begin{aligned}
(1-q)(y_{i+1}-y_i)&=2q\left(\sum_{j\le i}y_j-\sum_{j<i}y_j\right)=2qy_i,\\
(1-q)y_{i+1}&=(1+q)y_i,\qquad y_i=\theta^{i-1}\rho/(1-q).
\end{aligned}
$

Vì $\theta\ge1$ nên $\|B^{-1}\mathbf b\|_\infty\le y_m$. Theo định nghĩa chuẩn cảm sinh,

$
\|B^{-1}\|_\infty=\sup_{\mathbf b\ne0}\frac{\|B^{-1}\mathbf b\|_\infty}{\|\mathbf b\|_\infty}
\le\frac{\theta^{m-1}}{1-q}.
$

Với $\lambda\ne0$, chọn $\lambda T_{ii}=q$, $\lambda T_{ij}=2q$ khi $j<i$, $\mathbf b=\mathbf1$. Khi ấy $x_i=y_i$ nên đạt dấu bằng. Với $\lambda=0$ hai vế đều bằng 1.

$\square$

Để áp dụng cho $B_h$, lấy $\kappa=\|k\|_\infty$, vì $|K_{ij}|\le\kappa$. Nếu $q\le1/2$, $\log\theta=2\int_0^q(1-z^2)^{-1}\mathrm dz\le 8q/3$, nên chuẩn nghịch đảo mọi khối đầu bị chặn bởi $C_B=2e^{4|\lambda|\kappa\ell/3}$. Với $m=n$ và $h\to0$, **cận** $\theta^{n-1}/(1-q)$ tiến tới $e^{|\lambda|\kappa\ell}$ vì $\log\theta/(2q)\to1$.

Trường hợp $k=\kappa>0,\lambda>0$ có nghịch đảo không âm. Chuẩn bằng giá trị lớn nhất của nghiệm ứng với vế phải hằng 1. Hàng đầu cho 1, trừ hai phương trình hình thang liên tiếp cho tỉ số $\theta$ kể cả cặp đầu. Vậy chuẩn bằng $\theta^{n-1}$, đạt giới hạn nói trên. Với hạt nhân đổi dấu không thể suy ra đẳng thức từ cận.

**Thử trên hình.** Chọn $\lambda=2$, thay cấp khối đầu rồi tăng số khoảng. Với nhân hằng, hàng đầu của ma trận tích phân bằng 0 nên chuẩn thật thiếu thừa số $1/(1-q)$ so với cận cho cả lớp.

**Dự đoán.** Giữ số đoạn cố định, tăng cấp khối có làm chuẩn nghịch đảo giảm không?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Dùng các hàng cũ trong khối lớn hơn để so tổng trị tuyệt đối.

Đây là Grönwall rời rạc. Điều kiện khả nghịch từng lưới riêng lẻ yếu hơn ổn định (*stability*). Chẳng hạn $\operatorname{diag}(h,1)$ luôn khả nghịch khi $h>0$ nhưng chuẩn nghịch đảo ít nhất $1/h$.

![H8.2 · Chuẩn số và cận so sánh cho P3 khi thay tham số. Cận chỉ được vẽ khi q nhỏ hơn 1.](../assets/figs/ch08_fig02_stability_constant.svg)

**Dừng sau phần ổn định.** Từ $\log\theta\le8q/3$ hãy tự khử $n$ trong số mũ bằng $(n-1)h=\ell$ trước khi nhìn bảng.

| Đại lượng | Phụ thuộc vào đâu? |
|---|---|
| $\ell=b-a$, $M=\kappa=\|k\|_\infty$ trên hình vuông | Cố định đoạn và cách mở rộng hạt nhân, không phụ thuộc $n$. |
| $h=\ell/(n-1)$, $q=\vert \lambda\vert Mh/2$ | Thay đổi theo $n$. Ở đây $q$ là tỉ số trong định lý ổn định. Chương 9 dùng lại chữ $q$ cho số điểm Gauss. |
| $C_B=2\exp(4\vert \lambda\vert M\ell/3)$ | Chung cho mọi khối đầu và mọi $n$ thỏa $n-1\ge\vert \lambda\vert M\ell$, tức $q\le1/2$. |
| $\mathbf r_h=B_h F_hu-\mathbf G$ | Phụ thuộc lưới và nghiệm liên tục, cần ước lượng riêng. |

Ở P4, hàng đầu của phần dư bằng $F_1[u-g]$. Vì $e^t-1-t>0$ khi $t>0$, giá trị này dương dù $B_h\mathbf U_h-\mathbf G=0$. Phần nào trong sai số còn tồn tại khi giải hệ đúng tuyệt đối?

<a id="buoi-8-2"></a>

## Tách phần dư thành ba nguồn

<a id="def-residual"></a>

**Định nghĩa 8.2 · Phần dư trên hệ số F**

**Phần dư** (*residual*) ứng với hệ số $F_hu$ là $\mathbf r_h=B_hF_hu-\mathbf G$. **Tính nhất quán** (*consistency*) với cách chọn này và **hội tụ** (*convergence*) lần lượt là

$
\lim_{h\to0}\|\mathbf r_h\|_\infty=0,\qquad
\lim_{h\to0}\|u-u_h\|_\infty=0.
$

Phần dư đại số của nghiệm rời rạc là $B_h\mathbf U_h-\mathbf G=\mathbf0$ trong số học chính xác.

Ký hiệu $v=V_k u$, $u_j=u(t_j)$, $k_{ij}=k(t_i,t_j)$. Từ $F_hu=\mathbf G+\lambda F_hv$, thêm bớt $v(t_i)$ và hình thang trên mẫu thật. Ta được $r_i=\lambda(I_i+II_i+III_i)$, kể cả $\lambda=0$, với

$
\begin{aligned}
I_i &=F_i[v]-v(t_i),\\
II_i &=v(t_i)-\sum_jw_{ij}k_{ij}u_j,\\
III_i &=\sum_jw_{ij}\{k_{ij}u_j-K_{ij}F_j[u]\}.
\end{aligned}
$

Hạng I do lấy trung bình đầu ra, II do tích phân số, III do thay hai loại dữ liệu bằng trung bình. Với $g,k$ thuộc $C^2$, $u,v$ cũng thuộc $C^2$ theo công thức Leibniz.

| Nguồn | Hàng trong | Hàng biên | Lý do |
|---|---|---|---|
|I|$O(h^2)$|$O(h)$|Mômen thứ nhất|
|II|$O(h^2)$|$O(h^2)$|Nhân Peano trên đoạn kết thúc tại nút|
|III|$O(h^2)$|$O(h)$|Trọng số của cột ngoại lệ|

Để kiểm tra hàng cuối bảng, viết $k_{ij}u_j-K_{ij}F_j[u]=(k_{ij}-K_{ij})u_j+K_{ij}(u_j-F_j[u])$. Trong hàng trong, các cột trong có sai lệch $O(h^2)$ đều, tổng trọng số không quá $\ell$. Cột đầu có sai lệch $O(h)$ nhưng trọng số $h/2$, cột cuối chưa tham gia. Ở hàng cuối, sai lệch thứ nhất có thể là $O(h)$ trên cả hàng. Hàng đầu có tổng rỗng.

<a id="exm-residual"></a>

**Ví dụ 8.2 · Tính đủ ba hạng trên một hàng**

Lấy $u=t$, $k=\lambda=1$ trên $[0,1]$. Khi đó $g=t-t^2/2$, $v=t^2/2$. Với ba nút, tại hàng 2, $v(1/2)=1/8$ và $F_2[v]=7/48$. Vì thế $I_2=1/48$. Hình thang tích phân đúng $s$ nên $II_2=0$. Từ $F_1[u]=1/6$, $F_2[u]=1/2$,

$
III_2=\tfrac14(0-1/6)+\tfrac14(1/2-1/2)=-1/24 .
$

Vậy $r_2=-1/48$. Kiểm tra trực tiếp, $(B_hF_hu)_2=1/2-(1/6+1/2)/4=1/3$ và $G_2=1/2-7/48=17/48$. Chặn bằng tổng trị tuyệt đối sẽ cho $3/48$. Phép kiểm tra có dấu giúp phát hiện việc đảo chiều phần dư.

![H8.5 · Ba phần dư có dấu của P3. Các phần cùng dấu xếp chồng, trục dọc chuyển sang logarit ở ngoài vùng gần 0.](../assets/figs/ch08_fig05_residual_budget.svg)

## Hội tụ và cận toàn đoạn

<a id="thm-convergence"></a>

**Định lý 8.2 · Hội tụ với dữ liệu liên tục**

Cho $g\in C(I)$, $k\in C(I^2)$, $\lambda$ cố định. Hệ có nghiệm duy nhất khi $h$ đủ nhỏ và $u_h\to u$ đều. Nếu $g,k$ Lipschitz thì $\|u-u_h\|_\infty=O(h)$.

**Chứng minh.**

**Ổn định đều.** Đặt $M=\|k\|_\infty$. Tính dương và chuẩn hóa cho $|K_{ij}|\le M$. Với $h$ đủ nhỏ, $q=|\lambda|Mh/2\le1/2$. Theo [Định lý 8.1](#thm-stability) với $m=n$,

$
\begin{aligned}
\log\theta&=2\int_0^q\frac{\mathrm dx}{1-x^2}\le\tfrac83 q,\\
\|B_h^{-1}\|_\infty&\le 2\exp\bigl(\tfrac83(n-1)q\bigr)\\
=2\exp(4|\lambda|M\ell/3)=C_B .
\end{aligned}
$

**Nhất quán.** Đặt $v=V_k u$. Dùng $u=g+\lambda v$ và [Hệ rời rạc](#eq-discrete-system),

$
\begin{aligned}
\mathbf r_h&=(\mathrm{Id}_n-\lambda M_h)F_hu-F_hg\\
=\lambda(F_hv-M_h F_hu),\\
r_i&=\lambda\bigl[F_i[v]-v(t_i)+v(t_i)-(V_{k,h}u)(t_i)\bigr], \\
|F_i[v]-v(t_i)|&\le m_i^{-1}\int_I A_i(s)|v(s)-v(t_i)|\,\mathrm ds\le\omega_v(h).
\end{aligned}
$

Áp dụng [Định lý 7.1](07-operational-matrix.md#thm-kernel),

$
\begin{aligned}
\|\mathbf r_h\|_\infty&\le|\lambda|[\omega_v(h)+\|V_k-V_{k,h}\|\|u\|_\infty]\\
&\le|\lambda|\left[\omega_v(h)+\{\ell(\omega_k(h,2h)+\omega_k(h,0))+\tfrac32 Mh\}\|u\|_\infty\right].
\end{aligned}
$

Vế phải tiến về 0 vì $k$ liên tục đều và $v$ liên tục theo [Mệnh đề 6.2](06-volterra.md#prp-volterra-compact).

**Hội tụ.** Từ $B_h(F_hu-\mathbf U_h)=\mathbf r_h$, [Bổ đề 8.1](#lem-three-error), [Mệnh đề 4.4](04-f-transform-1d.md#prp-ft-norm) và [Mệnh đề 4.13](04-f-transform-1d.md#prp-ft-limit),

$
\begin{aligned}
u-u_h&=u-Q_hu+R_h B_h^{-1}\mathbf r_h,\\
\|u-u_h\|_\infty&\le\omega_u(2h)+C_B\|\mathbf r_h\|_\infty\longrightarrow0 .
\end{aligned}
$

**Trường hợp Lipschitz.** Gọi $L_g,L$ là hằng số Lipschitz của $g,k$ theo khoảng cách max. Tách đoạn tích phân như ở [Mệnh đề 6.2](06-volterra.md#prp-volterra-compact) cho $|v(y)-v(x)|\le L_v|y-x|$ với $L_v=(\ell L+M)\|u\|_\infty$. Do đó

$
\begin{aligned}
\omega_u(2h)&\le2h(L_g+|\lambda|L_v),\qquad \omega_k(h,2h)+\omega_k(h,0)\le3Lh, \\
\|u-u_h\|_\infty&\le h\bigl[2(L_g+|\lambda|L_v)\\
&\qquad+C_B|\lambda|\{L_v+(3\ell L+3M/2)\|u\|_\infty\}\bigr].
\end{aligned}
$

Hệ số của $h$ độc lập với lưới.

$\square$

**Thử trên hình.** Giữ $k=1$ và so sánh nguồn $t$ với nguồn hằng. Đường đứt nối giá trị phần dư tại nút để dễ đọc. Đường liền là sai số hàm tái tạo trên lưới mịn.

**Dự đoán.** Khi nguồn đổi từ $t$ sang 1, sai lệch nguồn tại đầu trái còn không?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Tách sai lệch của nguồn khỏi sai số do toán tử tích phân.

<a id="cor-smooth-bound"></a>

**Hệ quả 8.1 · Hằng số trong cận toàn đoạn**

**Cận tường minh.** Với dữ liệu $C^2$, $q\le1/2$, đặt $M=\kappa=\|k\|_\infty$, $D_f=\|f'\|_\infty$, $H=\|\partial_{ss}(ku)\|_\infty$, $L_k=\max(\|k_t\|_\infty,\|k_s\|_\infty)$, với $ku(t,s)=k(t,s)u(s)$. Nhờ $E|\Delta_i|=h/3$ và $h\le\ell$, ta có

$
|I_i|\le hD_v/3,\quad |II_i|\le h\ell^2H/12,\quad
|III_i|\le h\ell(2L_k\|u\|_\infty+\kappa D_u)/3.
$

Kết hợp các cận này với [Định lý 8.1](#thm-stability) ta có

$
\|u-u_h\|_\infty\le h\left[2D_u+C_B|\lambda|
\left(\frac{D_v}{3}+\frac{\ell^2H}{12}
+\frac{\ell}{3}(2L_k\|u\|_\infty+\kappa D_u)\right)\right].
$

**Chứng minh.**

Với $\Delta_i=s-t_i$ dưới mật độ $A_i/m_i$, $E|\Delta_i|=h/3$ như trong [Mệnh đề 5.4](05-f-transform-2d.md#prp-mixed). Theo [Định lý 1.3](01-real-analysis.md#thm-lagrange) và [Định lý 3.2](03-approximation.md#thm-trap) trên $[a,t_i]$,

$
\begin{aligned}
|I_i|&\le E|v(t_i+\Delta_i)-v(t_i)|\le D_v E|\Delta_i|=D_v h/3,\\
|II_i|&\le (t_i-a)h^2 H/12\le h\ell^2 H/12.
\end{aligned}
$

Khi $i=1$ thì $II_1=0$. Với hạng còn lại, theo định lý giá trị trung bình lần lượt theo hai biến,

$
\begin{aligned}
|K_{ij}-k_{ij}|&\le L_k E(|X|+|Y|)=2L_kh/3,\qquad\\
|F_j[u]-u_j|\le D_u h/3, \\
k_{ij}u_j-K_{ij}F_j[u]&=(k_{ij}-K_{ij})u_j+K_{ij}(u_j-F_j[u]), \\
|III_i|&\le\sum_j w_{ij}\left(\frac{2L_kh}{3}\|u\|_\infty+\kappa\frac{D_u h}{3}\right)\\
&\le\frac{\ell h}{3}(2L_k\|u\|_\infty+\kappa D_u).
\end{aligned}
$

Dòng cuối dùng $\sum_jw_{ij}=t_i-a$ và $w_{ij}\ge0$. Thế ba cận vào

$
\|u-u_h\|_\infty\le2D_u h+C_B|\lambda|\max_i(|I_i|+|II_i|+|III_i|)
$

theo [Bổ đề 8.1](#lem-three-error) với $\mathbf z_h=F_hu$ cho kết quả.

$\square$

Đối chiếu giả thiết và chuẩn trong Theorem 4 và Corollary 7 của P24. Tách câu hỏi về sự hội tụ khỏi câu hỏi về tốc độ.

![H8.3 · Với P3, độ lệch so với mẫu đúng và độ lệch so với trung bình đúng có cấu hình khác nhau.](../assets/figs/ch08_fig03_error_profile.svg)

![H8.4 · Quan sát thực nghiệm trên P1, P3 và P5. So sánh độ dốc nút trong với hai đầu và lưới mịn trước khi dự đoán bậc.](../assets/figs/ch08_fig04_convergence.svg)

## Bài tập nghiên cứu

| Bài | Câu hỏi | Một gợi ý |
|---|---|---|
|R1|Có chứng minh được bậc hai ở nút trong cho dữ liệu trơn?|So hệ với vectơ mẫu đúng, dùng T1, T4, T5 và khai triển $K_{ij}$.|
|R2|Tìm dữ liệu trơn cho sai số bên trái đúng bằng $h/3$.|Dùng mômen biên và quan hệ $u(a)=g(a)$.|
|R3|Điều gì đổi khi dùng đủ hai sườn thay cho nửa giá?|Áp dụng T3 cho từng trục rồi tính lại mômen.|
|R4|Tìm bậc của $u^*=g+\lambda V_ku_h$ trên toàn đoạn.|Tách hai ô ngoài khi tích phân sai số nội suy, dùng T1, T4.|
|R5|Có thể sửa hai thành phần cuối và đầu mà không giải lại hệ không?|Xét $g'(a)$ và $\Theta(b)$ từ Leibniz.|

Ghi dự đoán, giả thiết và vướng mắc của bạn theo mẫu ở Phụ lục D trước khi mở thư mục nghiên cứu.

## Bài tập cuối chương

### Củng cố và đọc bài báo

1. Kiểm tra khả nghịch với $k=1,n=3,\lambda=4$ trên đoạn đơn vị.
2. Giải $B_h\mathbf U=\mathbf1$ trên $[0,1]$ cho $k=\lambda=1$, rồi so với trường hợp ba nút.

3. Đối chiếu (44)–(48), (51)–(53) của P24. Phép trừ nào dẫn tới $\mathbf U_h-F_hu$?
4. Viết hàng 1 của $B_h$ và tìm $U_1$.

5. Tìm điều kiện đủ theo $n$ để $q<1$ khi $\ell=1$, $|\lambda|=3$, $\kappa=2$.
6. Hệ tam giác có đường chéo $1,-1/2,2$ có khả nghịch không?

7. Đếm số tích trong ba hàng đầu khi dùng thuật toán tổng quát.
8. Chứng minh nghịch đảo của ma trận tam giác dưới khả nghịch cũng tam giác dưới.

9. **Tự dẫn xuất.** Giải $(1-q)y_i=1+2q\sum_{j<i}y_j$ khi $0\le q<1$.
10. Với $q=1/3,m=4$, tính cận T4.

11. Kiểm tra ba thành phần phần dư khi $k=u=1$ trên $[0,1]$.
12. Nhiễu $\delta$ ở $G_n$ làm thay đổi các thành phần nào?

13. Tìm hệ có phần dư về 0 nhưng sai số nghiệm bằng 1.
14. Khi $\lambda=0$, giải hệ và giải thích phần sai số còn lại.

[Đối chiếu bài 1–14](../appendices/solutions.md#he-roi-rac)

<a id="luyen-08"></a>

### Thế tiến và truy tìm sai số

15. **Thế tiến.** Ba nút trên đoạn đơn vị, $k=1,\lambda=-1,g=t$. Tính toàn bộ $\mathbf U_h$ và $u_h(3/4)$.
16. **Khối đầu.** Trong bài trên, chỉ tăng $G_3$ thêm $0{,}01$. Tính ảnh hưởng tại $1/4,3/4,1$.
17. **Ngân sách sai số.** Cho sai số tái tạo $0{,}001$, chuẩn phần dư $0{,}0003$, $\|R_h\|=1$ và $\|B_h^{-1}\|\le6$. Có bảo đảm sai số dưới $0{,}002$ không?
18. **Tách phần dư.** Trong ví dụ $u=t,k=\lambda=1,n=3$, tính cả ba hạng ở hàng cuối.
19. **Hệ gần suy biến.** Lấy $n=3,k=1,\lambda=3{,}96$. Nếu chỉ $G_2$ tăng $10^{-4}$ thì $U_2,U_3$ tăng bao nhiêu?

[Đối chiếu bài 15–19](../appendices/solutions.md#loi-08)
