# Chương 2 · Chuẩn, toán tử bị chặn và chuỗi Neumann

[Mục lục](../README.md) · [Văn bản Raw](https://raw.githubusercontent.com/stoanhoc-07/fuzzy-transform-volterra/main/chapters/02-functional-analysis.md) · [Nguồn](../references.md)

| Buổi | Câu hỏi chính | Tự dựng lại | Vận dụng |
|---|---|---|---|
| [1](#buoi-2-1) | Chọn chuẩn nào để kiểm soát giá trị tại điểm? | Dùng dãy đỉnh nhọn phân biệt hai chuẩn. | Tính chuẩn đều và chuẩn tích phân của $t^m$ trên $[0,1]$. |
| [2](#buoi-2-2) | Khi nào có thể thử riêng hàm hằng? | Dùng thứ tự để tìm chuẩn toán tử dương. | Tính chuẩn của $Tf(t)=\int_0^t s f(s)\,\mathrm ds$ trên $C[0,1]$. |
| [3](#buoi-2-3) | Nhiễu nguồn đi vào nghiệm ra sao? | Tính chuẩn nghịch đảo trong P4. | Thay đoạn đơn vị bằng $[0,2]$. |

<a id="buoi-2-1"></a>

## Không gian vectơ và không gian hàm

<a id="def-linear-space"></a>

**Định nghĩa 2.1 · Không gian vectơ, không gian con và hệ sinh**

Trong chương này vô hướng là các số thực. Không gian vectơ $X$ là một nhóm giao hoán theo phép cộng, có phần tử không $0_X$, cùng phép nhân vô hướng thỏa

$
\begin{aligned}
\alpha(x+y)&=\alpha x+\alpha y, &(\alpha+\beta)x&=\alpha x+\beta x,\\
\alpha(\beta x)&=(\alpha\beta)x, &1x&=x .
\end{aligned}
$

Điều kiện nhóm giao hoán có nghĩa là phép cộng kết hợp, giao hoán, có phần tử trung hòa và mỗi phần tử có phần tử đối. Tập $V\subseteq X$ khác rỗng là **không gian con** nếu $\alpha x+\beta y\in V$ với mọi $x,y\in V$ và mọi $\alpha,\beta\in\mathbb R$.

**Bao tuyến tính** của $v_1,\ldots,v_n$ là

$
\operatorname{span}\{v_1,\ldots,v_n\}
=\left\{\sum_{i=1}^n c_i v_i:c_i\in\mathbb R\right\}.
$

Hệ **độc lập tuyến tính** nếu $\sum_i c_iv_i=0_X$ kéo theo mọi $c_i=0$. Một hệ độc lập sinh ra $V$ là một **cơ sở** của $V$, khi đó $\dim V=n$.

Trên tập $E$ bất kỳ, $\mathbb R^E$ gồm các hàm $E\to\mathbb R$ với $(\alpha f+\beta g)(x)=\alpha f(x)+\beta g(x)$. Khi $E=[a,b]$, $C([a,b])$ là không gian con của $\mathbb R^{[a,b]}$. Tập các hàm $E\to[0,1]$ với $E\ne\varnothing$ không đóng đối với phép cộng vì $1+1=2$. Tuy vậy, nếu $0\le\theta\le1$ thì $(1-\theta)f+\theta g$ vẫn nhận giá trị trong $[0,1]$. Đó là **tính lồi**.

Trong chương, $I=[a,b]$ với $a<b$. Trên $C([a,b])$ đặt $\|f\|_\infty=\max_{x\in[a,b]}|f(x)|$. Cực đại tồn tại theo [Mệnh đề 1.1](01-real-analysis.md#prp-extreme).

## Ba cách đo một dãy hàm

Có thể đo độ lớn của một hàm bằng chiều cao lớn nhất, diện tích dưới đồ thị trị tuyệt đối hoặc căn của tích phân bình phương. Các cách đo này cho những khái niệm hội tụ khác nhau.

Trên đoạn đơn vị, diện tích dưới $t^n$ là $1/(n+1)$, căn của tích phân bình phương là $1/\sqrt{2n+1}$, trong khi chiều cao cực đại luôn bằng 1. Bài P24 hỏi về sai số lớn nhất, nên cần kiểm soát cả những đỉnh hẹp.

<a id="exm-choose-norm"></a>

**Ví dụ 2.1 · Một sai số và ba quyết định**

Trên $[0,1]$, đặt $e_h(t)=\max(1-t/h,0)$ với $0<h\le1$. Đổi $t=hx$ trong tích phân cho

$
\|e_h\|_\infty=1,\qquad\|e_h\|_1=h/2,\qquad\|e_h\|_2=\sqrt{h/3}.
$

Nếu phép đo là giá trị tại 0 thì số đo sai 1. Nếu đo tổng tích lũy thì sai nhiều nhất $h/2$. Trước khi chọn thuật toán cần xác định đại lượng phải bảo toàn.

![H2.1 · Hai chuẩn tích phân của t mũ n tiến về 0, chuẩn cực đại giữ nguyên.](../assets/figs/ch02_fig01_three_norms.svg)

## Chọn không gian cho sai số

<a id="def-banach"></a>

**Định nghĩa 2.2 · Chuẩn, dãy Cauchy và không gian Banach**

Trên không gian vectơ thực $X$, chuẩn là ánh xạ $\|\cdot\|:X\to[0,\infty)$ thỏa với mọi $x,y\in X$, $\alpha\in\mathbb R$,

$
\begin{aligned}
\|x\|=0&\iff x=0,\\
\|\alpha x\|&=|\alpha|\|x\|,\\
\|x+y\|&\le\|x\|+\|y\|.
\end{aligned}
$

Khoảng cách cảm sinh là $d(x,y)=\|x-y\|$. Dãy $(x_n)$ là Cauchy nếu

$
\forall\varepsilon>0\ \exists N\ \forall m,n\ge N,\qquad\|x_m-x_n\|<\varepsilon.
$

Không gian định chuẩn $X$ là Banach nếu mọi dãy Cauchy trong $X$ hội tụ tới một phần tử của $X$.

<a id="prp-ccomplete"></a>

**Mệnh đề 2.1 · Tính đầy đủ của không gian hàm liên tục**

Không gian $C(I)$ với chuẩn cực đại là Banach.

**Chứng minh.**

Với $f,g\in C(I)$, $|f(t)+g(t)|\le\|f\|_\infty+\|g\|_\infty$ nên lấy max cho bất đẳng thức tam giác. Tính thuần nhất và tính xác định suy ra từ $|\alpha f(t)|=|\alpha||f(t)|$ và $\max_I|f|=0\iff f\equiv0$.

Cho $(f_n)$ Cauchy. Theo [Mệnh đề 1.2](01-real-analysis.md#prp-uniform-cauchy), tồn tại $f:I\to\mathbb R$ sao cho $\|f_n-f\|_\infty\to0$. Với $x\in I$ cố định, chọn $n$ để $\|f_n-f\|_\infty<\varepsilon/3$. Do $f_n$ liên tục tại $x$, tồn tại $\delta>0$ sao cho $|y-x|<\delta$ kéo theo

$
\begin{aligned}
|f(y)-f(x)|&\le |f(y)-f_n(y)|+|f_n(y)-f_n(x)|+|f_n(x)-f(x)|\\
&\le2\|f-f_n\|_\infty+|f_n(y)-f_n(x)|\\
&<2\varepsilon/3+\varepsilon/3=\varepsilon.
\end{aligned}
$

Suy ra $f\in C(I)$, hoàn tất chứng minh tính đầy đủ.

$\square$

<a id="def-lp"></a>

**Định nghĩa 2.3 · Không gian hàm khả tích và đồng nhất hầu khắp nơi**

Trên $I=[a,b]$ ta dùng độ đo Lebesgue, trùng với độ dài trên các đoạn. Một tính chất đúng **hầu khắp nơi** nếu tập ngoại lệ có độ đo 0. Một hàm thực $f$ đo được nếu mọi tập $\{x:f(x)>c\}$ đo được với $c\in\mathbb R$. Với $1\le p<\infty$, đặt

$
L^p(I)=\left\{f\text{ đo được trên }I:\int_I |f|^p<\infty\right\}\big/\!\sim,\qquad
\|f\|_p=\left(\int_I|f|^p\right)^{1/p},
$

trong đó $f\sim g$ nếu $f=g$ hầu khắp nơi. Đặt $\|f\|_{L^\infty}=\inf\{M\ge0:|f|\le M\text{ hầu khắp nơi}\}$. Hai hàm chỉ khác ở một điểm biểu diễn cùng phần tử của $L^p$, nên phép lấy mẫu điểm không xác định trên lớp tương đương.

<a id="prp-holder"></a>

**Mệnh đề 2.2 · Bất đẳng thức Hölder**

Cho $1\le p,q\le\infty$, $1/p+1/q=1$ với $1/\infty=0$. Nếu $f\in L^p(I)$, $g\in L^q(I)$ thì

$
\int_I|fg|\le\|f\|_p\|g\|_q.
$

Trường hợp $p=q=2$ là bất đẳng thức Cauchy–Schwarz.

**Chứng minh.**

Với $p=1$, tích phân bất đẳng thức $|fg|\le|f|\|g\|_{L^\infty}$ đúng hầu khắp nơi. Trường hợp $q=1$ tương tự. Xét $1<p<\infty$ và hai chuẩn khác 0. Với $b\ge0$, hàm $\phi(a)=a^p/p-ab$ trên $a\ge0$ có đạo hàm $\phi'(a)=a^{p-1}-b$ nên

$
\phi(a)\ge\phi(b^{1/(p-1)})=-b^q/q
\quad\Longrightarrow\quad ab\le a^p/p+b^q/q.
$

Thế $a=|f|/\|f\|_p$, $b=|g|/\|g\|_q$, lấy tích phân được

$
\frac{\int_I |fg|}{\|f\|_p\|g\|_q}
\le\frac{\int_I|f|^p}{p\|f\|_p^p}+\frac{\int_I|g|^q}{q\|g\|_q^q}=1.
$

Nếu một chuẩn bằng 0 thì $fg=0$ hầu khắp nơi.

$\square$

<a id="lem-minkowski"></a>

**Bổ đề 2.1 · Bất đẳng thức Minkowski**

Nếu $f,g\in L^p([a,b])$, $1\le p\le\infty$, thì $\|f+g\|_p\le\|f\|_p+\|g\|_p$.

**Chứng minh.**

Với $p=1$ tích phân bất đẳng thức tam giác điểm. Với $p=\infty$ lấy cận trên đúng thiết yếu. Khi $1<p<\infty$, đặt $u=f+g$, $q=p/(p-1)$. Do $|u|^p\le 2^{p-1}(|f|^p+|g|^p)$ theo tính lồi, $u\in L^p$. Áp dụng [Mệnh đề 2.2](#prp-holder) và $(p-1)q=p$,

$
\begin{aligned}
\|u\|_p^p&\le\int_a^b(|f|+|g|)|u|^{p-1}\\
&\le(\|f\|_p+\|g\|_p)\left(\int_a^b |u|^{(p-1)q}\right)^{1/q}\\
&=(\|f\|_p+\|g\|_p)\|u\|_p^{p-1}.
\end{aligned}
$

Nếu $\|u\|_p>0$ thì chia cho $\|u\|_p^{p-1}$. Trường hợp còn lại hiển nhiên.

$\square$

<a id="prp-complete-lp"></a>

**Mệnh đề 2.3 · Tính đầy đủ của các không gian khả tích**

Với $1\le p\le\infty$, $L^p([a,b])$ là Banach. Xem Theorem 4.8 [[brezis2011](../references.md#ref-brezis2011), p. 93].

**Chứng minh.**

Cho $(f_n)$ Cauchy. Chọn $n_j$ tăng sao cho $\|f_m-f_{n_j}\|_p\le2^{-j}$ với mọi $m\ge n_j$. Chọn các đại diện đo được và đặt $g_j=|f_{n_{j+1}}-f_{n_j}|$. Theo [Bổ đề 2.1](#lem-minkowski),

$
\left\|\sum_{j=k}^N g_j\right\|_p\le\sum_{j=k}^N2^{-j}\le2^{1-k}.
$

Với $p<\infty$, định lý hội tụ đơn điệu của tích phân Lebesgue cho phép lấy giới hạn dưới dấu tích phân của dãy không âm tăng $(\sum_{j=k}^N g_j)^p$. Vậy $G_k=\sum_{j=k}^\infty g_j$ thỏa $\|G_k\|_p\le2^{1-k}$. Với $p=\infty$, bỏ hợp đếm được các tập ngoại lệ của $g_j\le2^{-j}$ rồi cộng trực tiếp cũng được cận ấy.

Vì $G_1<\infty$ hầu khắp nơi, chuỗi sau hội tụ tuyệt đối hầu khắp nơi,

$
f=f_{n_1}+\sum_{j=1}^\infty(f_{n_{j+1}}-f_{n_j}),\qquad
|f-f_{n_k}|\le G_k .
$

Suy ra $f\in L^p$ và khi $m\ge n_k$,

$
\|f_m-f\|_p\le\|f_m-f_{n_k}\|_p+\|G_k\|_p
\le 2^{-k}+2^{1-k}\longrightarrow0 .
$

$\square$

Hai lần áp dụng tam giác cho $\big|\|x\|-\|y\|\big|\le\|x-y\|$. Mọi dãy hội tụ là Cauchy do chèn giới hạn. Trong Banach, nếu $\sum\|x_j\|$ hữu hạn, các tổng riêng là Cauchy bởi chặn đuôi nên $\sum x_j$ hội tụ.

Đổi chuẩn có thể làm mất tính đầy đủ. Trên $[0,1]$, nối tuyến tính từ 0 tại $1/2$ đến 1 tại $1/2+1/n$, kéo dài hằng hai bên. Dãy này cách hàm bước $\mathbf1_{(1/2,1]}$ đúng $1/(2n)$ trong chuẩn $L^1$, nên Cauchy. Một giới hạn liên tục phải bằng 0 hầu khắp nửa trái và 1 hầu khắp nửa phải. Liên tục buộc hai giá trị trên từng khoảng mở, trái với liên tục tại $1/2$.

<a id="hinh-hoc-hilbert"></a>

## Tích vô hướng và phép chiếu trực giao

<a id="def-hilbert-space"></a>

**Định nghĩa 2.4 · Không gian tiền Hilbert và Hilbert**

**Tích vô hướng** trên không gian thực $H$ là dạng song tuyến tính đối xứng $\langle x,y\rangle$ thỏa $\langle x,x\rangle>0$ với $x\ne0$. Đặt $\|x\|=\sqrt{\langle x,x\rangle}$. Hai vectơ **trực giao**, viết $x\perp y$, khi $\langle x,y\rangle=0$. Ký hiệu $x\perp V$ nghĩa là $x\perp v$ với mọi $v\in V$.

Không gian có tích vô hướng gọi là tiền Hilbert. Nếu đầy đủ theo chuẩn cảm sinh thì gọi là **không gian Hilbert**. Chẳng hạn $L^2([a,b])$ với $\langle f,g\rangle=\int_a^b f(x)g(x)\,\mathrm dx$ là Hilbert bởi [Mệnh đề 2.2](#prp-holder) và [Mệnh đề 2.3](#prp-complete-lp).

Với $y\ne0$ chọn $t=\langle x,y\rangle/\|y\|^2$. Khai triển bình phương cho

$
0\le\|x-ty\|^2=\|x\|^2-\frac{|\langle x,y\rangle|^2}{\|y\|^2}.
$

Suy ra $|\langle x,y\rangle|\le\|x\|\|y\|$, kể cả $y=0$. Do đó $\|x+y\|^2\le(\|x\|+\|y\|)^2$, chứng minh bất đẳng thức tam giác cho chuẩn cảm sinh.

<a id="prp-projection-h"></a>

**Mệnh đề 2.4 · Xấp xỉ tốt nhất trên không gian con đóng**

Cho $V$ là không gian con đóng của không gian Hilbert $H$. Với mọi $f\in H$ tồn tại duy nhất $v_*\in V$ sao cho

$
\|f-v_*\|=\inf_{v\in V}\|f-v\|,\qquad
v_*\ \text{đạt cực tiểu}\ \Longleftrightarrow\ f-v_*\perp V .
$

Ký hiệu $P_V f=v_*$, gọi là hình chiếu trực giao của $f$ lên $V$.

**Chứng minh.**

Đặt $d=\inf_{v\in V}\|f-v\|$. Chọn $v_n\in V$ thỏa $d\le\|f-v_n\|\le d+1/n$. Vì $(v_n+v_m)/2\in V$, khai triển tích vô hướng cho

$
\begin{aligned}
\|v_n-v_m\|^2
&=2\|f-v_n\|^2+2\|f-v_m\|^2-4\left\|f-\tfrac{v_n+v_m}2\right\|^2\\
&\le 2(d+1/n)^2+2(d+1/m)^2-4d^2\longrightarrow0.
\end{aligned}
$

Dãy Cauchy hội tụ trong $H$, và tính đóng cho $v_n\to v_*\in V$. Tính liên tục của chuẩn cho $\|f-v_*\|=d$.

Với $w\in V$ và $t\in\mathbb R$,

$
0\le\|f-v_*-tw\|^2-d^2=t^2\|w\|^2-2t\langle f-v_*,w\rangle.
$

Đạo hàm theo $t$ tại điểm cực tiểu $0$ cho $\langle f-v_*,w\rangle=0$. Đảo lại, nếu trực giao thì với mọi $v\in V$,

$
\|f-v\|^2=\|f-v_*\|^2+\|v_*-v\|^2.
$

Số hạng cuối triệt tiêu đúng khi $v=v_*$, suy ra tính tối ưu và duy nhất.

$\square$

<a id="cor-gram-system"></a>

**Hệ quả 2.1 · Hệ phương trình chuẩn**

Cho $v_1,\ldots,v_n$ độc lập tuyến tính trong $H$. Xấp xỉ tốt nhất $v_*=\sum_j c_jv_j$ trên bao tuyến tính của chúng có hệ số là nghiệm duy nhất của $G\mathbf c=\mathbf b$, với $G_{ij}=\langle v_j,v_i\rangle$, $b_i=\langle f,v_i\rangle$. Ma trận $G$ gọi là **ma trận Gram**.

**Chứng minh.**

Điều kiện trực giao cho $0=\langle f-\sum_j c_jv_j,v_i\rangle=b_i-\sum_j G_{ij}c_j$. Hơn nữa

$
\mathbf z^\top G\mathbf z=\left\|\sum_i z_i v_i\right\|^2>0\quad(\mathbf z\ne0).
$

Vì vậy $G$ khả nghịch. Nghiệm của hệ cho phần dư trực giao với mọi tổ hợp tuyến tính. Đẳng thức Pythagore trong [Mệnh đề 2.4](#prp-projection-h) cho tính tối ưu.

$\square$

**Trường hợp một chiều.** Với $V=\operatorname{span}\{1\}$, $c=\langle f,1\rangle/\langle1,1\rangle=(b-a)^{-1}\int_a^b f$. Khi thay độ đo $\mathrm dx$ bằng $A_i(x)\,\mathrm dx$, ta sẽ thu được thành phần thứ $i$ của phép biến đổi F. Việc ghép nhiều hằng số tối ưu cần một tiêu chuẩn sai số riêng.

<a id="buoi-2-2"></a>

## Đo tác động lớn nhất

<a id="def-operator"></a>

**Định nghĩa 2.5 · Toán tử tuyến tính bị chặn**

Cho hai không gian định chuẩn $X,Y$. Ánh xạ $T:X\to Y$ tuyến tính nếu $T(\alpha x+\beta y)=\alpha Tx+\beta Ty$ với mọi $x,y\in X$ và vô hướng $\alpha,\beta$. Toán tử tuyến tính $T$ bị chặn nếu

$
\exists C\ge0\ \forall x\in X,\qquad \|Tx\|_Y\le C\|x\|_X .
$

Ký hiệu $\mathcal L(X,Y)$ là không gian các toán tử tuyến tính bị chặn và $\|T\|_{X\to Y}=\sup_{\|x\|_X\le1}\|Tx\|_Y$.

<a id="prp-bounded"></a>

**Mệnh đề 2.5 · Liên tục tương đương bị chặn**

Với $T$ tuyến tính, ba tính chất tương đương là bị chặn, liên tục khắp $X$, liên tục tại 0. Khi đó $\|T\|$ là hằng số nhỏ nhất có thể dùng trong định nghĩa.

**Chứng minh.**

Nếu $T$ bị chặn thì $\|Tx-Ty\|=\|T(x-y)\|\le C\|x-y\|$. Do đó $T$ liên tục tại mọi điểm, đặc biệt tại 0.

Ngược lại, từ tính liên tục tại 0 với $\varepsilon=1$, chọn $\delta>0$ sao cho $\|y\|<\delta\Rightarrow\|Ty\|<1$. Với $x\ne0$, đặt $y=\delta x/(2\|x\|)$. Khi đó

$
\|y\|=\delta/2<\delta,\qquad
\|Tx\|=\frac{2\|x\|}{\delta}\|Ty\|\le\frac2\delta\|x\|.
$

Với $x=0$ bất đẳng thức vẫn đúng. Cuối cùng,

$
\|Tx\|=\|x\|\left\|T\left(\frac{x}{\|x\|}\right)\right\|\le\|T\|\|x\|\quad(x\ne0),
\qquad \sup_{\|x\|\le1}\|Tx\|\le C.
$

Vậy $C_{\min}=\|T\|$.

$\square$

<a id="cor-composition"></a>

**Hệ quả 2.2 · Tích các ánh xạ**

Nếu $T\in\mathcal L(X,Y)$, $S\in\mathcal L(Y,Z)$ thì $ST\in\mathcal L(X,Z)$ và $\|ST\|\le\|S\|\|T\|$.

**Chứng minh.**

Tính tuyến tính của $S,T$ cho tính tuyến tính của $ST$. Hơn nữa

$
\|ST\|=\sup_{\|x\|_X\le1}\|S(Tx)\|_Z
\le\|S\|\sup_{\|x\|_X\le1}\|Tx\|_Y=\|S\|\|T\|.
$

$\square$

Lặp bất đẳng thức tích cho $\|T^n\|\le\|T\|^n$ khi $T:X\to X$.

<a id="def-compact"></a>

**Định nghĩa 2.6 · Toán tử compact và đồng liên tục**

Toán tử compact gửi mỗi dãy bị chặn thành một dãy có dãy con hội tụ. Họ $\mathcal F\subset C(I)$ đồng liên tục đều nếu mỗi $\varepsilon>0$ có cùng một $\delta>0$ phù hợp cho mọi $f\in\mathcal F$ và mọi điểm của $I$. Toán tử tuyến tính bị chặn có ảnh nằm trong một không gian con hữu hạn chiều là compact theo Bolzano–Weierstrass trong không gian ấy.

<a id="prp-ascoli"></a>

**Mệnh đề 2.6 · Tiêu chuẩn Arzelà–Ascoli, chiều đủ**

Một họ hàm bị chặn đều và đồng liên tục đều trên $I$ có bao đóng compact trong $C(I)$.

**Chứng minh.**

Cho $(f_n)\subset\mathcal F$ và $\{x_i:i\ge1\}$ trù mật trong $I$. Vì $\sup_n|f_n(x_i)|\le\sup_{f\in\mathcal F}\|f\|_\infty<\infty$, trích liên tiếp các dãy con lồng nhau $\{f_n^{(i)}\}_n$ hội tụ tại $x_1,\ldots,x_i$. Dãy chéo $g_j=f_j^{(j)}$ hội tụ tại mọi $x_i$.

Với $\varepsilon>0$, chọn $\delta$ chung ứng với $\varepsilon/3$ trong điều kiện đồng liên tục. Do $I$ compact, sau khi đánh lại chỉ số,

$
I\subseteq\bigcup_{i=1}^r(x_i-\delta,x_i+\delta).
$

Từ tính Cauchy tại hữu hạn tâm, chọn $N=\max_{i\le r}N_i$ để $j,k\ge N$ kéo theo $\max_{i\le r}|g_j(x_i)-g_k(x_i)|<\varepsilon/3$. Với mỗi $t$, chọn $i$ sao cho $|t-x_i|<\delta$. Khi ấy

$
\begin{aligned}
|g_j(t)-g_k(t)|&\le|g_j(t)-g_j(x_i)|+|g_j(x_i)-g_k(x_i)|\\
&\quad+|g_k(x_i)-g_k(t)|<\varepsilon.
\end{aligned}
$

Lấy supremum và dùng [Mệnh đề 2.1](#prp-ccomplete) suy ra $(g_j)$ hội tụ đều. Nếu $f_n\in\overline{\mathcal F}$, chọn $u_n\in\mathcal F$ với $\|u_n-f_n\|_\infty<1/n$. Trên dãy con $u_{n_j}\to u$ vừa trích, $\|f_{n_j}-u\|_\infty\le1/n_j+\|u_{n_j}-u\|_\infty\to0$.

$\square$

## Khi nào chỉ cần thử hàm hằng?

<a id="def-positive"></a>

**Định nghĩa 2.7 · Toán tử dương**

Toán tử tuyến tính $T:C(I)\to C(I)$ là dương nếu $f\ge0$ kéo theo $Tf\ge0$ theo từng điểm. Do $g-f\ge0$ khi $f\le g$, điều này tương đương bảo toàn thứ tự.

<a id="prp-norm-one"></a>

**Mệnh đề 2.7 · Thử hàm hằng đơn vị**

Với $T$ dương ta có $|Tf|\le T|f|\le\|f\|_\infty T1$ và $\|T\|=\|T1\|_\infty$.

**Chứng minh.**

Từ $-|f|\le f\le |f|\le\|f\|_\infty 1$ và tính dương,

$
\begin{aligned}
-T|f|&\le Tf\le T|f|\le\|f\|_\infty T1,\\
\|Tf\|_\infty&\le\|f\|_\infty\|T1\|_\infty,\\
\|T\|&=\sup_{\|f\|_\infty\le1}\|Tf\|_\infty\le\|T1\|_\infty.
\end{aligned}
$

Chiều ngược lại theo $\|1\|_\infty=1$. Điều kiện dương là cần cho lập luận này. Chẳng hạn $Tf=f-f(a)$ cho $T1=0$ nhưng $T\ne0$.

$\square$

<a id="exm-triangle"></a>

**Ví dụ 2.2 · Toán tử tích phân**

Với $Vf(t)=\int_a^t f(s)\,\mathrm ds$, $V1=t-a$, nên $\|V\|=b-a$. Trên quả cầu đơn vị, $|Vf(y)-Vf(x)|\le|y-x|$, vậy lấy $\delta=\varepsilon$ chung cho mọi ảnh. Theo [Mệnh đề 2.6](#prp-ascoli), $V$ compact. Hai kết luận cần hai phép kiểm tra khác nhau.

![H2.2 · Tám ảnh tích phân nằm giữa hai đường thẳng có độ dốc ±1. Hàm hằng 1 chạm biên trên.](../assets/figs/ch02_fig02_unit_ball_action.svg)

## So sánh hệ tam giác bằng ma trận không âm

<a id="prp-infinity"></a>

**Mệnh đề 2.8 · Chuẩn ma trận cảm sinh bởi chuẩn max**

Với $A=(a_{ij})\in\mathbb R^{m\times n}$, chuẩn cảm sinh bởi chuẩn max là

$
\|A\|_\infty=\max_{1\le i\le m}\sum_{j=1}^n|a_{ij}|.
$

**Chứng minh.**

Đặt $R_i=\sum_j|a_{ij}|$ và chọn $i_*$ sao cho $R_{i_*}=\max_i R_i$. Với $\|x\|_\infty\le1$,

$
|(Ax)_i|=\left|\sum_j a_{ij}x_j\right|\le \sum_j |a_{ij}||x_j|\le R_i\le R_{i_*}.
$

Chọn $x_j=\operatorname{sgn}(a_{i_*j})$ với $\operatorname{sgn}(0)=0$. Khi đó

$
R_{i_*}=\sum_j a_{i_*j}\operatorname{sgn}(a_{i_*j})=(Ax)_{i_*}\le\|Ax\|_\infty\le\|A\|_\infty .
$

Hai cận trùng nhau.

$\square$

<a id="exm-sign"></a>

**Ví dụ 2.3 · Vì sao phải lấy trị tuyệt đối trước khi cộng?**

Với $A=\left(\begin{smallmatrix}1&-3\\2&1\end{smallmatrix}\right)$, $\|A\|_\infty=4$. Vectơ $(1,1)^T$ cho ảnh $(-2,3)^T$, còn $(1,-1)^T$ cho $(4,1)^T$. Dấu của hàng lớn nhất chỉ ra đầu vào đạt chuẩn.

<a id="lem-majorant"></a>

**Bổ đề 2.2 · Nguyên lý so sánh tam giác (T7)**

Cho $N,N'$ tam giác dưới, $|N_{ij}|\le N'_{ij}$, $N'_{ii}<1$, $|\mathbf b|\le\mathbf b'$ từng phần tử. Các nghiệm của $(\mathrm{Id}-N)\mathbf x=\mathbf b$ và $(\mathrm{Id}-N')\mathbf y=\mathbf b'$ thỏa $|\mathbf x|\le \mathbf y$.

**Chứng minh.**

Do $1-N_{ii}\ge1-|N_{ii}|\ge1-N'_{ii}>0$, hai hệ đều khả nghịch. Tại hàng đầu, $|x_1|\le b'_1/(1-N'_{11})=y_1$. Giả sử $|x_j|\le y_j$ với $j<i$. Khi đó

$
\begin{aligned}
(1-N'_{ii})|x_i|&\le(1-N_{ii})|x_i|\\
&=\left|b_i+\sum_{j<i}N_{ij}x_j\right|\\
&\le |b_i|+\sum_{j<i}|N_{ij}|\,|x_j|\\
&\le b'_i+\sum_{j<i}N'_{ij}y_j=(1-N'_{ii})y_i.
\end{aligned}
$

Chia cho $1-N'_{ii}$ hoàn tất quy nạp. Lấy $\mathbf b=0$ và $\mathbf b'=\mathbf e_k$ với từng $k$, suy ra $(\mathrm{Id}-N')^{-1}\mathbf e_k\ge0$. Mọi cột của nghịch đảo đều không âm.

$\square$

<a id="buoi-2-3"></a>

## Khả nghịch và nhiễu

<a id="def-inverse"></a>

**Định nghĩa 2.8 · Nghịch đảo hai phía**

Nếu $A:X\to Y$, ta gọi $B:Y\to X$ là nghịch đảo khi $BA=\mathrm{Id}_X$ và $AB=\mathrm{Id}_Y$. Đẳng thức thứ nhất buộc $A$ đơn ánh. Đẳng thức thứ hai buộc $A$ toàn ánh. Khi chỉ biết một trong hai cần kiểm tra đẳng thức còn lại.

<a id="thm-neumann"></a>

**Định lý 2.1 · Chuỗi Neumann**

Cho $X$ Banach và $T:X\to X$ tuyến tính bị chặn. Nếu $\sum_{j\ge0}\|T^j\|<\infty$ thì $\mathrm{Id}-T$ khả nghịch và nghịch đảo là $\sum_{j\ge0}T^j$ theo chuẩn toán tử. Nếu $\|T\|\le q<1$ thì sau hạng $m$, đuôi có chuẩn không quá $q^{m+1}/(1-q)$.

**Chứng minh.**

Đặt $S_m=\sum_{j=0}^m T^j$, $T^0=\mathrm{Id}$. Với $n>m$,

$
\begin{aligned}
\|(S_n-S_m)x\|&\le\sum_{j=m+1}^{n}\|T^j x\|\\
&\le\|x\|\sum_{j=m+1}^\infty\|T^j\|.
\end{aligned}
$

Do $X$ đầy đủ, $Sx=\lim_{n\to\infty}S_nx$ tồn tại. Lấy giới hạn trong các tổ hợp tuyến tính và trong $\|S_n x\|\le(\sum_{j\ge0}\|T^j\|)\|x\|$ cho $S\in\mathcal L(X,X)$. Từ cận đuôi,

$
\|S-S_m\|\le \sum_{j=m+1}^\infty\|T^j\|\longrightarrow0 .
$

Hai phép nhân đều rút gọn được vì các lũy thừa của $T$ giao hoán với $T$,

$
\begin{aligned}
(\mathrm{Id}-T)S_m=S_m(\mathrm{Id}-T)\\
&=\sum_{j=0}^m T^j-\sum_{j=1}^{m+1}T^j\\
&=\mathrm{Id}-T^{m+1}.
\end{aligned}
$

Theo [Hệ quả 2.2](#cor-composition), $\|(\mathrm{Id}-T)(S-S_m)\|\le(1+\|T\|)\|S-S_m\|\to0$, và tương tự với tích bên phải. Vì $\|T^{m+1}\|\to0$, $S$ là nghịch đảo hai phía. Khi $\|T\|\le q<1$, ta có

$
\|S-S_m\|\le\sum_{j=m+1}^\infty q^j=q^{m+1}/(1-q).
$

$\square$

**Thử trên hình.** Thử $q=-0{,}8$ rồi $q=0{,}8$. Vì sao hai cận đuôi giống nhau dù đường đi của tổng riêng khác hẳn nhau?

**Dự đoán.** Khi hệ số âm, tổng riêng tiếp theo nằm ở phía nào của giới hạn?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Xét dấu của $q^{m+1}/(1-q)$.

<a id="lem-inverse-noise"></a>

**Bổ đề 2.3 · Nhiễu của toán tử khả nghịch**

Cho $A,A_h:X\to Y$ tuyến tính bị chặn giữa hai không gian Banach.
Nếu $A$ có nghịch đảo bị chặn và $E=A^{-1}(A_h-A)$ thỏa $\|E\|<1$, thì $A_h=A(\mathrm{Id}+E)$ và

$
\|A_h^{-1}\|\le\frac{\|A^{-1}\|}{1-\|E\|},\qquad
\|x_h-x\|\le\|A_h^{-1}\|\|b_h-A_hx\|
$

khi $A_hx_h=b_h$ và $x\in X$ bất kỳ.

**Chứng minh.**

Ta có $AE=A_h-A$, do đó $A_h=A(\mathrm{Id}+E)$. Theo [Định lý 2.1](#thm-neumann) cho $-E$,

$
\begin{aligned}
A_h^{-1}&=(\mathrm{Id}+E)^{-1}A^{-1}=\sum_{j=0}^{\infty}(-E)^j A^{-1},\\
\|A_h^{-1}\|&\le\sum_{j=0}^{\infty}\|E\|^j\|A^{-1}\|\\
=\frac{\|A^{-1}\|}{1-\|E\|}.
\end{aligned}
$

Mặt khác, $A_h(x_h-x)=b_h-A_h x$. Nhân trái với $A_h^{-1}$ rồi lấy chuẩn được

$
\|x_h-x\|=\|A_h^{-1}(b_h-A_hx)\|\le\|A_h^{-1}\|\|b_h-A_hx\|.
$

$\square$

<a id="p4-chuan"></a>

### P4 và chuẩn của phép lấy nguyên hàm

Nếu đặt $Vf(t)=\int_0^t f(s)\,\mathrm ds$, bài toán P4 trở thành $(\mathrm{Id}-V)u=g$ với $g(t)=t$. Để biết một sai lệch nhỏ trong $g$ có thể bị khuếch đại bao nhiêu, cần tính chuẩn nghịch đảo. Tại sao tiêu chuẩn $\|V\|<1$ lại bỏ sót ví dụ này?

**Tìm ý tưởng.** Phép tích phân bảo toàn thứ tự. Thử hàm hằng $\mathbf1$ ở mỗi lần lặp để vừa có cận trên vừa tìm được hàm đạt cận.

<a id="prp-v-powers"></a>

**Mệnh đề 2.9 · Hệ số khuếch đại chính xác trên đoạn đơn vị**

Trên $C[0,1]$ với chuẩn cực đại, $\|V^m\|=1/m!$ với mọi số nguyên $m\ge0$ và $\|(\mathrm{Id}-V)^{-1}\|=e$.

**Chứng minh.**

Với $m=0$, $V^0=\mathrm{Id}$. Từ $V^m\mathbf1(t)=t^m/m!$ suy ra

$
V^{m+1}\mathbf1(t)=\int_0^t\frac{s^m}{m!}\,\mathrm ds=\frac{t^{m+1}}{(m+1)!}.
$

Nếu $\|f\|_\infty\le1$ thì $-V^m\mathbf1\le V^mf\le V^m\mathbf1$. Lấy chuẩn và thử $f=\mathbf1$ cho đẳng thức. Tuy $\|V\|=1$, chuỗi $\sum_m\|V^m\|=e$ hội tụ. Theo [Định lý 2.1](#thm-neumann), $S=(\mathrm{Id}-V)^{-1}=\sum_{m=0}^\infty V^m$ nên $\|S\|\le e$. Mặt khác $S\mathbf1(t)=e^t$, suy ra $\|S\|\ge e$.

$\square$

Với hai nguồn $g,\widetilde g$, tuyến tính cho $\|\widetilde u-u\|_\infty\le e\|\widetilde g-g\|_\infty$. Nhiễu hằng $\widetilde g-g=\eta$ cho hiệu nghiệm $\eta e^t$, đạt cận. [Chương 6](06-volterra.md#p4-chuoi) sẽ dùng lại chính $V$ để tìm nghiệm.

## Điểm bất động và sự phụ thuộc vào dữ liệu

<a id="thm-contraction"></a>

**Định lý 2.2 · Nguyên lý co Banach**

Trên không gian metric đầy đủ khác rỗng, nếu $T:X\to X$ thỏa $d(Tx,Ty)\le qd(x,y)$ với $0\le q<1$, thì $T$ có duy nhất một điểm bất động $x^*$. Với $x_{j+1}=Tx_j$ và $x_0$ bất kỳ,

$
d(x_j,x^*)\le\frac{q^j}{1-q}d(x_1,x_0).
$

**Chứng minh.**

Quy nạp từ tính co cho $d(x_{j+1},x_j)\le q^j d(x_1,x_0)$. Với $m>n$,

$
\begin{aligned}
d(x_m,x_n)&\le\sum_{j=n}^{m-1}d(x_{j+1},x_j)\\
&\le q^n\frac{1-q^{m-n}}{1-q}\,d(x_1,x_0)\\
&\le\frac{q^n}{1-q}d(x_1,x_0)\longrightarrow0.
\end{aligned}
$

Do $X$ đầy đủ, tồn tại $x^*$ với $x_n\to x^*$. Cho $m\to\infty$ trong cận trên thu được ước lượng sai số. Hơn nữa

$
d(Tx^*,x^*)\le q\,d(x^*,x_n)+d(x_{n+1},x^*)\to0 .
$

Vậy $Tx^*=x^*$. Nếu $Ty=y$ thì $0\le d(x^*,y)=d(Tx^*,Ty)\le qd(x^*,y)$. Do $1-q>0$ nên $d(x^*,y)=0$.

$\square$

**Thử trên hình.** Theo dõi dãy lặp $x_{m+1}=1+qx_m$, $x_0=1$. Đặt $q$ gần 1 để thấy vì sao cận cần mẫu $1-|q|$.

**Dự đoán.** Đổi dấu $q$ nhưng giữ độ lớn có đổi tốc độ co không?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** So tỉ số hai khoảng cách liên tiếp với trị tuyệt đối của $q$.

Cho $u=g+Ru$, $u_n=g_n+R_nu_n$ trên cùng không gian. Đặt $\rho=\|(\mathrm{Id}-R)^{-1}\|$ và $\varepsilon_n=\|R_n-R\|$. Nếu $\rho\varepsilon_n<1$, trừ hai phương trình và nhóm theo $\mathrm{Id}-R_n$ cho

$
\|u-u_n\|\le\frac{\rho}{1-\rho\varepsilon_n}
(\|g-g_n\|+\|(R-R_n)u\|).
$

Ở Chương 8, ta chứng minh ổn định riêng trên không gian vectơ vì kích thước hệ thay đổi theo lưới.

![H2.4 · Các tổng riêng cho bài toán cos tiến nhanh hơn cận hình học. Chương 6 sẽ giải thích mẫu số giai thừa.](../assets/figs/ch02_fig04_neumann_series.svg)

## Thứ tự các lượng từ

<a id="def-oplimit"></a>

**Định nghĩa 2.9 · Hội tụ mạnh và hội tụ chuẩn**

Hội tụ điểm của hàm cho phép $N$ phụ thuộc $t$. Hội tụ đều đòi cùng $N$ cho mọi $t$. Ví dụ $t^m$ trên $[0,1]$ có giới hạn điểm gián đoạn tại 1, nên không thể hội tụ đều. Hội tụ mạnh của toán tử đòi $\|(T_h-T)f\|\to0$ cho từng $f$ cố định. Hội tụ chuẩn còn đòi cùng $h_0(\varepsilon)$ cho mọi $f$ trong quả cầu đơn vị.

**Thử trên hình.** Giảm $h$. Hãy so sánh độ chênh ở hai điểm $0,h$ đối với một hàm cố định và đối với hàm phụ thuộc lưới.

**Dự đoán.** Khi $h$ giảm, đường nào vẫn biến thiên một đơn vị trên đoạn đầu?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Chỉ ra hàm nào phải thay đổi cùng $h$ để đạt cận.

Xét $D_h f=f(h)-f(0)$ trên $[0,1]$. Liên tục cho $D_h f\to0$ với $f$ cố định. Nhưng $f_h(t)=\min(t/h,1)$ có chuẩn 1 và $D_h f_h=1$. Thậm chí $2f_h-1$ cho 2, cận trên từ tam giác. Vậy $\|D_h\|=2$.

Lấy $I_n f$ là đường gấp khúc nối các mẫu trên lưới đều. Mỗi đoạn là trung bình lồi của hai mẫu nên $\|f-I_nf\|\le\omega_f(h)$. Do đó $VI_n\to V$ mạnh. Nhưng hàm răng cưa $u_n$ bằng 0 tại các nút, bằng 1 tại mọi trung điểm, affine giữa các điểm liên tiếp, có $I_nu_n=0$ và diện tích $1/2$ trên đoạn đơn vị. Suy ra $\|V-VI_n\|\ge1/2$. Hội tụ chuẩn luôn kéo theo hội tụ mạnh bởi $\|(T_n-T)f\|\le\|T_n-T\|\|f\|$.

![H2.3 · Hai hàm thử cho kết quả khác nhau. Răng cưa tùy lưới giữ sai số ½, còn sai số tích phân của cos cố định giảm.](../assets/figs/ch02_fig03_pointwise_vs_norm.svg)

<a id="prp-density"></a>

**Mệnh đề 2.10 · Mở rộng hội tụ từ một tập trù mật**

Cho $T_h,T\in\mathcal L(X,Y)$, $\sup_h\|T_h\|\le C<\infty$ và $D\subset X$ trù mật. Nếu $T_hv\to Tv$ với mọi $v\in D$ thì $T_hf\to Tf$ với mọi $f\in X$.

**Chứng minh.**

Với $\varepsilon>0$ và $f\in X$, chọn $v\in D$ sao cho $\|f-v\|<\varepsilon/[2(1+C+\|T\|)]$. Giữ $v$ cố định, chọn $h_0$ để $0<h<h_0$ kéo theo $\|(T_h-T)v\|<\varepsilon/2$. Khi đó

$
\begin{aligned}
\|(T_h-T)f\|&\le\|T_h(f-v)\|+\|(T_h-T)v\|+\|T(v-f)\|\\
&\le(C+\|T\|)\|f-v\|+\|(T_h-T)v\|<\varepsilon.
\end{aligned}
$

Vì $f$ tùy ý, ta có hội tụ mạnh trên $X$.

$\square$

## Bài tập cuối chương

### Củng cố và đọc bài báo

1. Tính chuẩn $Tf(t)=\int_0^t sf(s)\,\mathrm d s$ trên $C[0,1]$. Hãy tìm hàm đạt chuẩn.
2. Chứng minh $V$ compact bằng ước lượng trực tiếp trên quả cầu đơn vị. Vì sao điều này chưa cho tốc độ trong (23)?

3. Đọc H2.3 theo chiều giảm $h$. Giải thích vì sao không thể thay $\|f''\|_\infty$ bằng một hằng chung cho $\|f\|_\infty\le1$. Đọc Theorem 1, 3, 4 của [[perfilieva2024volterra](../references.md#ref-perfilieva2024volterra)], phân loại (23), (36), (51) theo đối tượng được lấy supremum.
4. Tính $\|t^m\|_1,\|t^m\|_2$ trên $[0,1]$, $m\ge1$.

5. Tính chuẩn của phép lấy giá trị $f\mapsto f(a)$ trên $C(I)$.
6. Tính chuẩn cực đại cảm sinh của ma trận có hai hàng $(1,-2)$ và $(0,2)$.

7. **Tự dẫn xuất.** Vì sao $T$ tuyến tính dương trên $C(I)$ có chuẩn $\|T1\|$?
8. Cho ví dụ $T1=0$ nhưng $T\ne0$.

9. Chứng minh $\|AB\|\le\|A\|\|B\|$ cho hai toán tử bị chặn ghép được.
10. Nếu $\|A\|\le1/3$, chặn đuôi chuỗi Neumann sau số hạng $A^4$.

11. So sánh nghiệm $x_1=-1,x_2=2-x_1/2$ với hệ lấy trị tuyệt đối các dữ liệu.
12. Chứng minh hội tụ theo chuẩn toán tử kéo theo hội tụ trên từng hàm cố định.

13. Tìm chuẩn của $T_mf=f(1/m)-f(0)$ trên $C[0,1]$. Ảnh từng hàm có hội tụ không?
14. Từ $\|B^{-1}\|=4$, $\|\delta B\|\le0{,}1$, chặn chuẩn nghịch đảo mới.

[Đối chiếu bài 1–14](../appendices/solutions.md#toan-tu)

<a id="luyen-02"></a>

### Chuẩn và điểm bất động

15. **Chọn chuẩn.** Trên $[0,1]$ đặt $v_h(t)=h\max(1-t/h,0)$. Tính ba chuẩn và bậc tương ứng.
16. **Đầu vào xấu nhất.** Với hai hàng của $A$ là $(2,-1,2)$ và $(-1,3,-4)$, tìm chuẩn max cảm sinh và mọi vectơ thực chuẩn 1 đạt chuẩn đó.
17. **Điểm bất động.** Cho $T(x)=1-x/2$, $x_0=1$. Tính ba lần lặp, nghiệm và cận ở bước ba.
18. **Hội tụ mạnh.** Với $T_h f=h^{-1}\int_0^h f(s)\,\mathrm ds-f(0)$, chứng minh $T_h f\to0$ cho từng $f\in C[0,1]$ nhưng $\|T_h\|=2$.
19. **Nghịch đảo không cần co.** Tìm ma trận $T$ có chuẩn max bằng 3 nhưng chuỗi Neumann dừng sau hai số hạng.
20. **Hình chiếu.** Xấp xỉ $x^2$ trên $[0,1]$ bởi $c_0+c_1x$ theo chuẩn $L^2$. Viết hệ Gram và tính bình phương sai số nhỏ nhất.
21. **Hai tích vô hướng.** Chiếu $x$ lên các hàm hằng trong $L^2([0,1])$ và trong $L^2([0,1],2x\,\mathrm dx)$. So sánh kết quả.
22. **Không gian con.** Chứng minh $V=\{f\in C([0,1]):f(0)=0\}$ đóng theo chuẩn đều. Tính khoảng cách từ hàm 1 đến $V$ và cho hai xấp xỉ tốt nhất khác nhau.

[Đối chiếu bài 15–22](../appendices/solutions.md#loi-02)
