# Chương 1 · Giải tích thực cho bài toán xấp xỉ

[Mục lục](../README.md) · [Văn bản Raw](https://raw.githubusercontent.com/stoanhoc-07/fuzzy-transform-volterra/main/chapters/01-real-analysis.md) · [Nguồn](../references.md)

| Buổi | Câu hỏi chính | Tự dựng lại | Vận dụng |
|---|---|---|---|
| [1](#tap-va-doan) | Khi nào một chỉ số đủ cho cả đoạn? | Đổi thứ tự lượng từ và tìm ngưỡng. | Thay $t/n$ bằng $t^2/n^2$ trên $[0,2]$. |
| [2](#buoi-1-2) | Làm sao loại một hệ số chưa biết? | Dựng hàm phụ rồi áp dụng Rolle. | Viết Taylor của $\sin t$ quanh $\pi/2$ đến bậc hai, chặn dư. |

**Kiểm tra đầu vào.** Với $U=[-1,1]$, $f(t)=t^2$ và $A=(0,1)$, hãy xác định $f(U), f^{-1}(A),\inf A$ và cho biết $A$ có phần tử nhỏ nhất không.

<details>
<summary>Tự kiểm tra</summary>

Ta có $f(U)=[0,1]$, $f^{-1}(A)=(-1,0)\cup(0,1)$, $\inf A=0\notin A$. Mỗi $x\in A$ có $x/2\in A$ nhỏ hơn. Nếu giải thích được cả bốn kết luận, có thể chuyển tới [câu hỏi về cửa sổ](#cua-so).

</details>

<a id="tap-va-doan"></a>

## Ôn tập về tập hợp, ánh xạ và đoạn thực

<a id="def-universe"></a>

**Định nghĩa 1.1 · Tập nền và hàm chỉ thị**

Cho $U\ne\varnothing$. **Tập nền** (*universe of discourse*) là tập tất cả các đối tượng đang xét. Ký hiệu $\mathcal P(U)=\{E:E\subseteq U\}$ là tập lũy thừa của $U$. Mỗi tập con thông thường $E$ xác định một **hàm chỉ thị**

$
\mathbf 1_E:U\longrightarrow\{0,1\},\qquad
\mathbf 1_E(x)=\begin{cases}1&x\in E,\\0&x\notin E.\end{cases}
$

Ta có $E=\{x\in U:\mathbf1_E(x)=1\}$ và $\mathbf1_{U\setminus E}=1-\mathbf1_E$. Trong lý thuyết tập mờ ta sẽ thay tập giá trị $\{0,1\}$ bằng đoạn $[0,1]$.

<a id="def-map-domain"></a>

**Định nghĩa 1.2 · Ánh xạ, ảnh và nghịch ảnh**

Ký hiệu $f:X\to Y$, $x\mapsto f(x)$ cho biết **miền xác định** $X$, **tập đích** $Y$ và quy tắc gán duy nhất một giá trị cho mỗi $x$. Cho $E\subseteq X$, $B\subseteq Y$,

$
f(E)=\{f(x):x\in E\},\qquad f^{-1}(B)=\{x\in X:f(x)\in B\}.
$

Tập $f(X)\subseteq Y$ gọi là **ảnh** của $f$. Nghịch ảnh của tập luôn xác định, kể cả khi $f$ không có hàm ngược. Với $g:Y\to Z$, phép hợp $g\circ f$ được xác định bởi $(g\circ f)(x)=g(f(x))$.

Với $f:\mathbb R\to\mathbb R$, $f(x)=x^2$, ta có $f(\mathbb R)=[0,\infty)$, $f^{-1}([0,4])=[-2,2]$. Tập đích và ảnh có thể khác nhau.

<a id="def-intervals"></a>

**Định nghĩa 1.3 · Khoảng, đoạn và nửa khoảng**

Một tập $J\subseteq\mathbb R$ có tính chất khoảng nếu $x,y\in J$ và $x<z<y$ kéo theo $z\in J$. Với hai số thực bất kỳ $a<b$, ta dùng các quy ước sau.

| Tập | Điều kiện đối với $x\in\mathbb R$ | Tên gọi |
|---|---|---|
| $(a,b)$ | $a<x<b$ | Khoảng mở |
| $[a,b]$ | $a\le x\le b$ | Đoạn |
| $[a,b)$ | $a\le x<b$ | Nửa khoảng đóng bên trái |
| $(a,b]$ | $a<x\le b$ | Nửa khoảng đóng bên phải |

Mỗi tập trên có độ dài $b-a$. Đoạn suy biến $[a,a]=\{a\}$ có độ dài 0. Hai ký hiệu $\pm\infty$ không phải số thực, nên phía vô hạn luôn dùng ngoặc tròn.

<a id="def-metric"></a>

**Định nghĩa 1.4 · Không gian mêtric và bao đóng**

Mêtric $d:X\times X\to[0,\infty)$ thỏa $d(x,y)=0\iff x=y$, $d(x,y)=d(y,x)$ và $d(x,z)\le d(x,y)+d(y,z)$. Cặp $(X,d)$ là **không gian mêtric**. Quả cầu mở tâm $x$, bán kính $r>0$ và bao đóng của $E\subseteq X$ trong $X$ là

$
B_X(x,r)=\{y\in X:d(x,y)<r\},\qquad
\overline E^{\,X}=\{x\in X:\forall r>0,\ B_X(x,r)\cap E\ne\varnothing\}.
$

Tập $E$ mở trong $X$ nếu mỗi $x\in E$ có một quả cầu như vậy nằm trong $E$. Tập $E$ đóng nếu $E=\overline E^{\,X}$, trù mật trong $X$ nếu $\overline E^{\,X}=X$.

Trên $\mathbb R$, $d(x,y)=|x-y|$. Trên $X=[a,b]$, $B_X(a,r)=[a,a+r)$ khi $0<r<b-a$. Do đó $\overline{(a,b)}^{\,[a,b]}=[a,b]$ nhưng $\overline{(a,b)}^{\,(a,b)}=(a,b)$.

<a id="def-bounds"></a>

**Định nghĩa 1.5 · Cận trên đúng và cận dưới đúng**

Với $E\subset\mathbb R$ khác rỗng và bị chặn trên, $s=\sup E$ khi và chỉ khi

$
(\forall x\in E,\ x\le s)\quad\text{và}\quad
(\forall\varepsilon>0,\ \exists x_\varepsilon\in E,\ s-\varepsilon<x_\varepsilon).
$

Nếu $s\in E$ thì $s=\max E$. Với tập bị chặn dưới, $\inf E=-\sup(-E)$ và $\min E=\inf E$ khi cận dưới đúng thuộc $E$.

Chẳng hạn $\sup(0,1)=1$ vì $1$ là cận trên và $1-\min(\varepsilon/2,1/2)\in(1-\varepsilon,1)\cap(0,1)$. Khoảng này không có phần tử lớn nhất. Trên $[0,1]$, cả $\max$ và $\sup$ đều bằng $1$.

<a id="cua-so"></a>

## Một mẫu hay cả cửa sổ?

Một phép đo lấy trung bình nhiệt độ quanh $x$. Nếu khoảng đo hẹp dần, ta cần một cận sai số dùng được ở **mọi** vị trí của cảm biến. Tại đầu thanh, khoảng đo chỉ nằm về một phía. Sự thay đổi nhỏ về hình học ấy sẽ xuất hiện trong Lemma 1 của bài báo.

Đo hai lần tại cùng một vị trí có thể cho hai số khác nhau do nhiễu. Nếu thay một mẫu bằng giá trị trung bình, ta đã đánh đổi khả năng phân biệt các biến thiên nhỏ lấy điều gì? Trước hết hãy bỏ nhiễu và đo sai lệch do chính cửa sổ.

<a id="exm-sensor"></a>

**Ví dụ 1.1 · Độ phân giải của cảm biến**

Trên thanh $[0,1]$, nhiệt độ thật là $f(t)=t^2$. Cảm biến báo trung bình đều trên $[x,x+d]$. Tích phân rồi chia $d$ cho $x^2+xd+d^2/3$. So với đầu trái, sai lệch là $xd+d^2/3$. So với trung điểm, sai lệch chỉ còn $d^2/12$. Cùng phép đo nhưng thay vị trí đại diện có thể đổi cả bậc sai số.

## Liên tục và tính compact

<a id="def-domain"></a>

**Định nghĩa 1.6 · Hạn chế, giá của hàm và phân chia đoạn**

Cho $f:X\to\mathbb R$ trên một không gian mêtric và $E\subseteq X$. **Hạn chế** $f|_E$ chỉ nhận đối số thuộc $E$. **Giá** của $f$ là

$
\operatorname{supp}_X f=\overline{\{x\in X:f(x)\ne0\}}^{\,X}.
$

Khi $X=[a,b]$, một phép chia đoạn là một dãy hữu hạn $a=t_1<\cdots<t_n=b$. Hàm liên tục từng khúc theo phép chia này khi liên tục trên mỗi $(t_i,t_{i+1})$ và có giới hạn một phía hữu hạn tại hai đầu từng khoảng. Độ dài các đoạn con có thể khác nhau.

Trong các phát biểu sau, $[a,b]$ luôn là đoạn thực bất kỳ với $a<b$. Ký hiệu $I=[a,b]$ chỉ viết tắt cho đoạn ấy. Khi xét một tập tổng quát hơn, ta ghi rõ tập trong giả thiết.

<a id="def-continuity"></a>

**Định nghĩa 1.7 · Liên tục và tính compact**

Cho $E\subseteq\mathbb R$ và $x\in E$. Hàm $f:E\to\mathbb R$ liên tục tại $x$ nếu

$
\forall\varepsilon>0\ \exists\delta=\delta(x,\varepsilon)>0\ \forall y\in E,\quad
|y-x|<\delta\ \Longrightarrow\ |f(y)-f(x)|<\varepsilon .
$

Ký hiệu $C(E)$ là không gian các hàm thực liên tục trên $E$. Trên đoạn $I=[a,b]$, $C^r(I)=\{f:f^{(j)}\in C(I),\ 0\le j\le r\}$ với đạo hàm một phía ở biên.

Tập $K\subset\mathbb R$ là compact nếu với mọi dãy $(x_n)\subset K$ tồn tại dãy con $(x_{n_j})$ và $x\in K$ sao cho $x_{n_j}\to x$. Đoạn $[a,b]$ compact theo Bolzano–Weierstrass và tính đóng.

<a id="prp-extreme"></a>

**Mệnh đề 1.1 · Cực trị trên tập compact**

Với $K$ compact khác rỗng và $f\in C(K)$, có $x_-,x_+\in K$ sao cho $f(x_-)\le f(x)\le f(x_+)$ với mọi $x\in K$.

**Chứng minh.**

Giả sử $f$ không bị chặn. Khi đó $\forall n\ge1,\ \exists x_n\in K:\ |f(x_n)|>n$. Tính compact và tính liên tục cho

$
x_{n_j}\to x\in K
\quad\Longrightarrow\quad
|f(x_{n_j})|\to |f(x)|<\infty,
$

trái với $|f(x_{n_j})|>n_j\to\infty$. Đặt $M=\sup_{t\in K} f(t)$. Theo định nghĩa supremum và tính compact,

$
\begin{aligned}
M-\frac1n&< f(y_n)\le M,\qquad y_n\in K,\\
y_{n_j}&\longrightarrow x_+\in K,\\
M&=\lim_{j\to\infty} f(y_{n_j})=f(x_+).
\end{aligned}
$

Áp dụng kết quả cho $-f$, ta có $\inf_K f=-\max_K(-f)=f(x_-)$.

$\square$

Vì vậy $\|f\|_\infty=\max_I|f|$ có nghĩa. Trên $(0,1)$, hàm $t$ có supremum 1 nhưng không đạt 1. Tổng quát, với $f\in C(I)$, $\sup_{(a,b)}|f|=\max_I|f|$ vì mọi đầu mút đều là giới hạn của các điểm bên trong.

<a id="def-uniform-cont"></a>

**Định nghĩa 1.8 · Liên tục đều**

Hàm $f:I\to\mathbb R$ liên tục đều trên $I$ nếu

$
\forall\varepsilon>0\ \exists\delta=\delta(\varepsilon)>0\ \forall x,y\in I,\quad
|x-y|<\delta\ \Longrightarrow\ |f(x)-f(y)|<\varepsilon .
$

Liên tục tại $x$ cho phép bán kính $\delta$ phụ thuộc $x$. Trên $(0,1]$, hàm $\sin(1/x)$ bị chặn bởi 1. Chọn $x_j=1/(2j\pi+\pi/2)$ và $y_j=1/(2j\pi+3\pi/2)$. Khoảng cách tiến về 0 nhưng chênh lệch giá trị luôn là 2. Không thể dùng một bán kính chung cho $\varepsilon=1$.

<a id="thm-heine"></a>

**Định lý 1.1 · Heine–Cantor**

Nếu $K$ compact và $f\in C(K)$ thì $f$ liên tục đều trên $K$.

**Chứng minh.**

Giả sử $f$ không liên tục đều. Phủ định các lượng từ trong [Định nghĩa 1.8](#def-uniform-cont), ta được

$
\exists\varepsilon_0>0\ \forall \delta>0\ \exists x,y\in K,\quad
|x-y|<\delta,\quad |f(x)-f(y)|\ge\varepsilon_0.
$

Chọn $\delta=1/n$ và ký hiệu cặp điểm tương ứng là $x_n,y_n$. Từ tính compact, trích $x_{n_j}\to x\in K$. Khi đó

$
\begin{aligned}
|y_{n_j}-x|&\le |y_{n_j}-x_{n_j}|+|x_{n_j}-x|\\
&< n_j^{-1}+|x_{n_j}-x|\longrightarrow0.
\end{aligned}
$

Vì $f$ liên tục tại $x$,

$
0<\varepsilon_0\le |f(x_{n_j})-f(y_{n_j})|
\le |f(x_{n_j})-f(x)|+|f(y_{n_j})-f(x)|\longrightarrow0,
$

mâu thuẫn.

$\square$

**Thử trên hình.** Với $\varepsilon=0{,}4$ hãy dự đoán vị trí khó nhất cho $\sqrt t$ và $t^2$. Trên đoạn đơn vị, $|\sqrt y-\sqrt x|\le\sqrt{|y-x|}$ còn $|y^2-x^2|\le2|y-x|$. Hai công thức này cho hai cách chọn $\delta$.

**Dự đoán.** Với căn bậc hai, cửa sổ gần đầu nào có dao động lớn hơn?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Dùng hiệu hai căn rồi so với trường hợp bình phương.

![H1.4 · Khoảng cách giữa hai dãy điểm giảm về 0, trong khi độ chênh của sin nghịch đảo vẫn bằng 2.](../assets/figs/ch01_fig04_uniform_continuity.svg)

## Hội tụ điểm và hội tụ đều

Muốn dùng một bảng gồm hữu hạn hệ số cho **mọi** điểm hỏi $t$, ta phải chọn kích thước bảng trước khi biết $t$. Đó là lý do cần phân biệt hai thứ tự lượng từ sau.

<a id="def-uniform-limit"></a>

**Định nghĩa 1.9 · Hội tụ điểm và hội tụ đều**

Cho $f_n,f:I\to\mathbb R$. Hội tụ điểm được định nghĩa bởi

$
\forall t\in I\ \forall\varepsilon>0\ \exists N(t,\varepsilon)\ \forall n\ge N,\quad
|f_n(t)-f(t)|<\varepsilon .
$

Hội tụ đều được định nghĩa bởi

$
\forall\varepsilon>0\ \exists N(\varepsilon)\ \forall n\ge N\ \forall t\in I,\quad
|f_n(t)-f(t)|<\varepsilon .
$

Điều kiện thứ hai tương đương $\|f_n-f\|_\infty=\sup_{t\in I}|f_n(t)-f(t)|\to0$.

<a id="exm-sup-threshold"></a>

**Ví dụ 1.2 · Chọn kích thước từ sai số cho phép**

Cho $u(t)=e^t-1$ trên $I=[0,1]$. Để tập đọc cận, xét dãy giả định $v_n(t)=u(t)+t/n$ với $n\ge1$. Ta có

$
E_n=\sup_{t\in I}|v_n(t)-u(t)|=\frac1n
$

vì dấu bằng đạt ở $1$. Do $E_n<\varepsilon\iff n>1/\varepsilon$, chỉ số nhỏ nhất dùng chung cho mọi $t$ là $\lfloor1/\varepsilon\rfloor+1$, trong đó $\lfloor x\rfloor$ là số nguyên lớn nhất không vượt $x$. Với $\varepsilon=0{,}01$, chọn 100 sẽ sai tại $t=1$. Chọn 101 thì đúng trên toàn đoạn. Đây là dãy thử do ta đặt ra. Sai số của phương pháp F cần được chứng minh riêng ở Chương 8.

<a id="exm-point"></a>

**Ví dụ 1.3 · Dãy lũy thừa**

Trên $[0,1]$, $t^n$ tiến về 0 trừ tại 1, nơi giới hạn bằng 1. Với $t_n=2^{-1/n}$ thì $t_n^n=1/2$ trong khi $f(t_n)=0$. Supremum của sai số bằng 1 vì có thể tiến tới 1 từ trái.

<a id="prp-uniform-cauchy"></a>

**Mệnh đề 1.2 · Tiêu chuẩn Cauchy đều**

Một dãy hàm thực hội tụ đều khi và chỉ khi với mỗi $\varepsilon>0$ có $N$ để $m,n\ge N$ kéo theo $\sup_I|f_n-f_m|<\varepsilon$.

**Chứng minh.**

**Chiều cần.** Chọn $N$ để $n\ge N$ kéo theo $\|f_n-f\|_\infty<\varepsilon/2$. Với $m,n\ge N$,

$
\|f_m-f_n\|_\infty\le\|f_m-f\|_\infty+\|f_n-f\|_\infty<\varepsilon.
$

**Chiều đủ.** Vì $|f_m(t)-f_n(t)|\le\|f_m-f_n\|_\infty$, dãy $(f_n(t))$ là Cauchy trong $\mathbb R$. Đặt $f(t)=\lim_{m\to\infty} f_m(t)$. Với $N$ ứng với $\varepsilon/2$ trong giả thiết, ta có

$
\begin{aligned}
n\ge N,\ t\in I\quad&\Longrightarrow\quad |f_n(t)-f(t)|\\
&=\lim_{m\to\infty}|f_n(t)-f_m(t)|\le\varepsilon/2.
\end{aligned}
$

Lấy supremum theo $t$ sau khi lấy giới hạn, suy ra $\|f_n-f\|_\infty<\varepsilon$.

$\square$

Nếu mỗi $f_n$ liên tục, chọn $n$ để sai số đều dưới $\varepsilon/3$. Tại $x$, chọn $y$ gần $x$ để $|f_n(y)-f_n(x)|<\varepsilon/3$. Thêm hai sai số xấp xỉ cho tính liên tục của $f$. Chiều đảo sai. Với $f_n(t)=nt e^{-nt}$ trên $[0,1]$, giới hạn điểm là hàm 0 liên tục, nhưng lấy đạo hàm cho đỉnh $1/e$ tại $1/n$.

<a id="prp-weierstrass"></a>

**Mệnh đề 1.3 · Tiêu chuẩn Weierstrass cho chuỗi hàm**

Cho $v_j:I\to\mathbb R$ và $M_j\ge0$ sao cho $|v_j(t)|\le M_j$ với mọi $t\in I$. Nếu $\sum_{j=1}^{\infty} M_j<\infty$ thì $\sum_{j=1}^{\infty}v_j$ hội tụ tuyệt đối tại mỗi điểm và hội tụ đều trên $I$.

**Chứng minh.**

Đặt $S_n=\sum_{j=1}^n v_j$. So sánh với chuỗi $\sum M_j$ cho hội tụ tuyệt đối. Với $m>n$,

$
\begin{aligned}
\|S_m-S_n\|_\infty\\
&=\sup_{t\in I}\left|\sum_{j=n+1}^m v_j(t)\right|\\
&\le\sum_{j=n+1}^m\sup_{t\in I}|v_j(t)|\\
&\le\sum_{j=n+1}^\infty M_j\xrightarrow[n\to\infty]{}0 .
\end{aligned}
$

Cận cuối độc lập với $m$. Áp dụng [Mệnh đề 1.2](#prp-uniform-cauchy) cho $(S_n)$.

$\square$

<a id="cor-term-integral"></a>

**Hệ quả 1.1 · Đổi giới hạn và tích phân**

Nếu $f_n\in C(I)$ hội tụ đều tới $f$ thì $\int_a^t f_n(s)\,\mathrm ds\to\int_a^t f(s)\,\mathrm ds$ đều theo $t\in I$.

**Chứng minh.**

Giới hạn đều $f$ liên tục. Với $\ell=b-a$,

$
\begin{aligned}
\sup_{t\in I}\left|\int_a^t f_n-\int_a^t f\right|\\
&\le\sup_{t\in I}\int_a^t |f_n(s)-f(s)|\,\mathrm ds\\
&\le\ell\|f_n-f\|_\infty\to0.
\end{aligned}
$

Lấy $f_n$ là tổng riêng của một chuỗi hàm liên tục hội tụ đều, suy ra có thể tích phân từng số hạng.

$\square$

![H1.2 · Đỉnh của hai dãy hàm dịch về đầu mút. Giới hạn điểm liên tục của dãy bên phải vẫn chưa đủ cho hội tụ đều.](../assets/figs/ch01_fig02_pointwise_vs_uniform.svg)

## Môđun liên tục

<a id="def-modulus"></a>

**Định nghĩa 1.10 · Môđun liên tục**

Môđun liên tục (*modulus of continuity*) là

$
\omega_f(d)=\sup_{\substack{x,y\in I\\ |x-y|\le d}}|f(x)-f(y)|,\qquad d\ge0.
$

Ký hiệu $\omega(f,d)=\omega_f(d)$. Từ tập cặp điểm trong supremum suy ra $\omega_f(0)=0$, hàm không giảm và $|f(x)-f(y)|\le\omega_f(|x-y|)\le2\|f\|_\infty$. Điều kiện $\omega_f(d)\to0$ tương đương liên tục đều. Chiều thuận chọn $d$ sao cho supremum dưới $\varepsilon$, chiều nghịch dùng bán kính ứng với $\varepsilon/2$.

Nếu $|x-y|\le d+e$, chọn $z$ trên đoạn nối hai điểm, cách $x$ một khoảng $\min(d,|x-y|)$. Khi ấy $|y-z|\le e$. Chèn $f(z)$ rồi lấy supremum được tính dưới cộng $\omega_f(d+e)\le\omega_f(d)+\omega_f(e)$. Quy nạp cho $\omega_f(nd)\le n\omega_f(d)$, làm tròn lên cho $\omega_f(cd)\le(1+c)\omega_f(d)$ với $c\ge0$.

**Thử trên hình.** Giữ độ dài $d$ cố định rồi thay vị trí cửa sổ. Khoảng cách ngang bằng nhau có cho dao động dọc bằng nhau không?

**Dự đoán.** Đẩy đoạn dài $d$ về bên phải thì hiệu hai giá trị tăng hay giảm?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Khai triển $(x+d)^2-x^2$ và chỉ ra số hạng phụ thuộc vị trí.

<a id="exm-modulus"></a>

**Ví dụ 1.4 · Đặt cửa sổ ở đâu để đạt supremum?**

Với $f(t)=t^2$ trên $[0,1]$, nếu $y=x+r$, $0\le r\le d\le1$, thì $y^2-x^2=2rx+r^2\le 2r-r^2\le2d-d^2$. Dấu bằng tại $x=1-d$, $y=1$. Một cửa sổ đặt giữa khoảng có thể đánh giá thấp dao động lớn nhất.

Với $0\le d\le1$, hàm $t$ cho đúng $d$, còn $\sqrt t$ cho $\sqrt d$ vì $\sqrt{x+r}\le\sqrt x+\sqrt r$, dấu bằng khi $x=0$. Tổng quát, điều kiện Hölder $|f(x)-f(y)|\le L|x-y|^\gamma$, $0<\gamma\le1$, cho cận $Ld^\gamma$. Với hàm affine không hằng, riêng cận môđun không thể cung cấp bậc hai.

![H1.1 · Trên trục logarit, môđun của căn bậc hai có độ dốc ½. Cửa sổ đạt dao động lớn nhất của bình phương nằm bên phải.](../assets/figs/ch01_fig01_modulus_window.svg)

<details>
<summary>Thử trên hình H1.1 · Đổi hàm và độ dài cửa sổ</summary>
<p><strong>Dự đoán.</strong> Đổi hàm có làm vị trí dao động lớn nhất thay đổi không?</p>
*Hình động có trong bản Quarto.*
<p><strong>Giải thích.</strong> So sánh hai hiệu ở hai đầu với cùng độ dài cửa sổ.</p>
</details>

<a id="buoi-1-2"></a>

## Định lý Rolle và số nghiệm của đạo hàm

Muốn ước lượng sai số nội suy, ta thường biết chính xác **nơi sai số bằng 0**. Rolle biến thông tin này thành thông tin về đạo hàm mà không cần biết công thức nghiệm.

<a id="lem-fermat"></a>

**Bổ đề 1.1 · Điều kiện cần của Fermat**

Nếu $f$ có cực trị địa phương tại điểm trong $c$ và khả vi tại $c$ thì $f'(c)=0$.

**Chứng minh.**

Giả sử $f$ đạt cực đại địa phương tại $c$. Tồn tại $\delta>0$ sao cho $f(c+h)-f(c)\le0$ khi $|h|<\delta$. Do đó

$
\frac{f(c+h)-f(c)}h
\begin{cases}
\le0,&0<h<\delta,\\
\ge0,&-\delta<h<0.
\end{cases}
$

Cho $h\to0^+$ và $h\to0^-$, ta có $f'_+(c)\le0\le f'_-(c)$. Tính khả vi cho $f'_+(c)=f'_-(c)=f'(c)$, suy ra $f'(c)=0$. Nếu $c$ là điểm cực tiểu, áp dụng kết quả cho $-f$.

$\square$

<a id="thm-rolle"></a>

**Định lý 1.2 · Rolle**

Cho $a<b$, $f:[a,b]\to\mathbb R$ liên tục trên $[a,b]$, khả vi trên $(a,b)$ và $f(a)=f(b)$. Khi đó tồn tại ít nhất một $c\in(a,b)$ sao cho $f'(c)=0$.

**Chứng minh.**

Đặt $d=f(a)=f(b)$. Theo [Mệnh đề 1.1](#prp-extreme) tồn tại $x_-,x_+\in[a,b]$ sao cho

$
m=f(x_-)=\min_{[a,b]}f\ \le d\le\ \max_{[a,b]}f=f(x_+)=M .
$

Xét ba trường hợp loại trừ nhau.

**Trường hợp 1.** Nếu $m=M$ thì $m\le f(x)\le m$ với mọi $x$. Bởi vậy $f\equiv d$ và $f'(c)=0$ với mọi $c\in(a,b)$.

**Trường hợp 2.** Nếu $M>d$ thì $f(x_+)>f(a)=f(b)$, do đó $x_+\notin\{a,b\}$. Tại $c=x_+$, [Bổ đề 1.1](#lem-fermat) cho $f'(c)=0$.

**Trường hợp 3.** Nếu $M=d$ và $m<M$ thì $f(x_-)<f(a)=f(b)$. Lấy $c=x_-\in(a,b)$ và áp dụng [Bổ đề 1.1](#lem-fermat) tại cực tiểu.

$\square$

**Thử trên hình.** Đếm các tiếp tuyến ngang trong ba trường hợp. Với hàm có góc gấp, hãy chỉ rõ giả thiết bị vi phạm trước khi xem kết quả.

**Dự đoán.** Với hàm giá trị tuyệt đối, tiếp tuyến ngang nằm ở đâu?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Đối chiếu hai đạo hàm một phía tại đỉnh với giả thiết Rolle.

**Kiểm tra từng giả thiết.** Trên $[0,1]$, đặt $f(t)=t$ nếu $t<1$ và $f(1)=0$. Hai đầu bằng nhau, đạo hàm bằng 1 ở trong, nhưng hàm gián đoạn ở 1. Giữ $f(1)=1$ thì khôi phục liên tục và mất điều kiện bằng nhau. Hàm $|t-1/2|$ cho thấy không thể bỏ khả vi. Với $\sin(2\pi t)$, cả $1/4$ lẫn $3/4$ đều thỏa kết luận.

<a id="cor-rolle-many"></a>

**Hệ quả 1.2 · Rolle lặp**

Nếu $f\in C^m([a,b])$ có $m+1$ nghiệm phân biệt $x_0<\cdots<x_m$ thì $f^{(m)}$ có ít nhất một nghiệm trong $(x_0,x_m)$.

**Chứng minh.**

Đặt $x_i^{(0)}=x_i$. Giả sử với $0\le r<m$ đã có

$
x_0^{(r)}<\cdots<x_{m-r}^{(r)},\qquad f^{(r)}(x_i^{(r)})=0 .
$

Áp dụng [Định lý 1.2](#thm-rolle) cho $f^{(r)}$ trên từng đoạn có hai đầu liên tiếp. Với $0\le i<m-r$ ta nhận được

$
x_i^{(r)}<x_i^{(r+1)}<x_{i+1}^{(r)},
\qquad f^{(r+1)}(x_i^{(r+1)})=0 .
$

Các khoảng mở đôi một rời nhau nên $m-r$ điểm mới phân biệt. Quy nạp tới $r=m$ cho $\xi=x_0^{(m)}\in(x_0,x_m)$ và $f^{(m)}(\xi)=0$.

$\square$

<a id="exm-rolle-aux"></a>

**Ví dụ 1.5 · Tạo nghiệm thứ ba bằng một tham số**

Cho $f(t)=t^3$ trên $[0,1]$ và đường nối hai đầu $L(t)=t$. Hiệu $e=f-L$ có hai nghiệm nhưng cần dùng đạo hàm hai. Ta muốn thêm nghiệm tại $x=1/4$ mà giữ hai nghiệm cũ. Đặt $H(t)=e(t)-C t(t-1)$. Từ $H(x)=0$ suy ra

$
C=\frac{1/64-1/4}{(1/4)(-3/4)}=\frac54 .
$

Theo [Hệ quả 1.2](#cor-rolle-many), có $\xi$ để $0=H''(\xi)=6\xi-5/2$, tức $\xi=5/12$. Vậy $e(x)=f''(\xi)x(x-1)/2$. Tại [Chương 3](03-approximation.md) ta sẽ dùng chính cấu trúc này với điểm $x$ tùy ý và không cần giải ra $\xi$.

## Giá trị trung bình và tính chính quy

<a id="thm-lagrange"></a>

**Định lý 1.3 · Giá trị trung bình Lagrange**

Nếu $f$ liên tục trên $[a,b]$ và khả vi trong $(a,b)$, có $\xi\in(a,b)$ sao cho $f(b)-f(a)=f'(\xi)(b-a)$.

**Chứng minh.**

Đặt

$
m=\frac{f(b)-f(a)}{b-a},\qquad
g(t)=f(t)-f(a)-m(t-a).
$

Ta có $g\in C[a,b]$, $g$ khả vi trên $(a,b)$ và

$
\begin{aligned}
g(a)&=f(a)-f(a)=0,\\
g(b)&=f(b)-f(a)-\frac{f(b)-f(a)}{b-a}(b-a)=0 .
\end{aligned}
$

Bởi [Định lý 1.2](#thm-rolle), có $\xi\in(a,b)$ sao cho

$
0=g'(\xi)=f'(\xi)-m
\quad\Longrightarrow\quad f(b)-f(a)=f'(\xi)(b-a).
$

$\square$

**Thử trên hình.** Thay hai đầu rồi đọc độ dốc. Với $f=t^2$ tiếp điểm ở trung điểm. Thử xem điều này còn đúng với $t^3$ hay không.

**Dự đoán.** Đối với $t^2$, điểm tiếp xúc có nằm giữa hai đầu theo đúng nghĩa trung điểm không?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Giải $2c=(b^2-a^2)/(b-a)$ rồi thử đổi hàm.

<a id="cor-monotone"></a>

**Hệ quả 1.3 · Dấu và độ lớn đạo hàm**

Nếu $f\in C[a,b]$ khả vi trên $(a,b)$ và $m\le f'\le M$ thì với $a\le x<y\le b$,

$
m(y-x)\le f(y)-f(x)\le M(y-x).
$

**Chứng minh.**

Theo [Định lý 1.3](#thm-lagrange) trên $[x,y]$, tồn tại $\xi\in(x,y)$ sao cho

$
m\le f'(\xi)=\frac{f(y)-f(x)}{y-x}\le M .
$

Nhân với $y-x>0$ được kết luận. Lấy $m=0$ cho tính không giảm, $m=M=0$ cho hàm hằng, và $m=-L,M=L$ cho $|f(y)-f(x)|\le L|y-x|$.

$\square$

<a id="def-holder"></a>

**Định nghĩa 1.11 · Điều kiện Hölder và Lipschitz**

Với $0<\alpha\le1$, hàm $f$ thỏa điều kiện Hölder bậc $\alpha$ nếu tồn tại $L<\infty$ sao cho $|f(y)-f(x)|\le L|y-x|^\alpha$ với mọi $x,y\in I$. Khi $\alpha=1$, ta gọi đây là điều kiện Lipschitz. Tương đương, $\omega_f(d)\le Ld^\alpha$ với mọi $d\ge0$, vì có thể lấy $d=|x-y|$ theo chiều ngược.

Hàm Lipschitz với hằng $L$ thỏa $|f(y)-f(x)|\le L|y-x|$ cho mọi cặp. Vậy $f\in C^1(I)$ là Lipschitz với $L=\|f'\|_\infty$, nên $\omega_f(d)\le Ld$. Với $\sqrt t$ trên $[0,1]$, thương sai phân tại 0 là $1/\sqrt t$, cho thấy liên tục đều yếu hơn Lipschitz.

## Taylor và cách chọn tâm khai triển

<a id="thm-taylor"></a>

**Định lý 1.4 · Taylor với phần dư tích phân và Lagrange**

Cho $r$ nguyên không âm và $f\in C^{r+1}(I)$. Với $x,y\in I$, $x\ne y$, đặt $P_r(y)=\sum_{j=0}^r f^{(j)}(x)(y-x)^j/j!$. Khi đó $R_r=f(y)-P_r(y)$ thỏa

$
R_r=\int_x^y\frac{(y-s)^r}{r!}f^{(r+1)}(s)\,\mathrm d s
=\frac{f^{(r+1)}(\xi)}{(r+1)!}(y-x)^{r+1}
$

với $\xi$ nằm giữa $x,y$.

**Chứng minh.**

Đặt $J_k=\int_x^y (y-s)^k f^{(k+1)}(s)/k!\,\mathrm ds$. Định lý cơ bản của giải tích cho $J_0=f(y)-f(x)$. Với $1\le k\le r$, tích phân từng phần cho

$
\begin{aligned}
J_k&=\left[\frac{(y-s)^k}{k!}f^{(k)}(s)\right]_x^y\\
+\int_x^y\frac{(y-s)^{k-1}}{(k-1)!}f^{(k)}(s)\,\mathrm ds\\
&=J_{k-1}-\frac{f^{(k)}(x)}{k!}(y-x)^k .
\end{aligned}
$

Cộng các đẳng thức $J_k-J_{k-1}$, ta có

$
J_r=J_0-\sum_{k=1}^r\frac{f^{(k)}(x)}{k!}(y-x)^k=f(y)-P_r(y).
$

Đổi biến $s=x+\theta(y-x)$, kể cả khi $y<x$,

$
J_r=\frac{(y-x)^{r+1}}{r!}\int_0^1(1-\theta)^r f^{(r+1)}(x+\theta(y-x))\,\mathrm d\theta.
$

Đặt $v(\theta)=f^{(r+1)}(x+\theta(y-x))$. Vì $\int_0^1(1-\theta)^r\,\mathrm d\theta=1/(r+1)$,

$
\min v\le (r+1)\int_0^1(1-\theta)^r v(\theta)\,\mathrm d\theta\le\max v .
$

Nếu $v$ không hằng thì cả hai bất đẳng thức đều nghiêm do trọng số dương trong $(0,1)$. Tính liên tục cho một $\theta_*\in(0,1)$ để biểu thức giữa bằng $v(\theta_*)$. Khi $v$ hằng, chọn $\theta_*=1/2$. Thế $\xi=x+\theta_*(y-x)$ vào $J_r$ được dạng Lagrange.

$\square$

<a id="cor-taylor-bound"></a>

**Hệ quả 1.4 · Từ đẳng thức tới cận đồng thời**

Với các giả thiết của [Định lý 1.4](#thm-taylor), nếu $|y-x|\le h$ thì $|R_r|\le \|f^{(r+1)}\|_\infty h^{r+1}/(r+1)!$.

**Chứng minh.**

Từ dạng tích phân sau đổi biến,

$
\begin{aligned}
|R_r|&\le\frac{|y-x|^{r+1}}{r!}\|f^{(r+1)}\|_\infty\int_0^1(1-\theta)^r\,\mathrm d\theta\\
&\le\frac{h^{r+1}}{(r+1)!}\|f^{(r+1)}\|_\infty.
\end{aligned}
$

Đặc biệt $|f(y)-f(x)-f'(x)(y-x)|\le \|f''\|_\infty|y-x|^2/2$.

$\square$

**Thử trên hình.** Giữ $t=0{,}8$, tăng bậc từ 0 đến 4 và đối chiếu sai số với cận. Cận dùng $e$ trên cả đoạn đơn vị.

**Dự đoán.** Giữ bậc cố định, đưa điểm tính gần 0 thì phần dư thay đổi thế nào?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Tách ảnh hưởng của $t^{m+1}$ khỏi cận đạo hàm.

![H1.3 · Đồ thị hàm mũ nằm giữa hai parabol giới hạn phần dư quanh điểm 0,3.](../assets/figs/ch01_fig03_taylor_remainder.svg)

## Trung bình có trọng số và đối xứng

Tính đơn điệu của tích phân theo sau từ tích phân hàm không âm là không âm. Tích phân $-|v|\le v\le |v|$ cho $|\int v|\le\int |v|$.

<a id="def-weighted"></a>

**Định nghĩa 1.12 · Trung bình có trọng số**

Với $w$ khả tích không âm, $\int_I w>0$, đặt $M_w[f]=\int_I fw/\int_I w$ cho $f\in C(I)$.

<a id="prp-weight-order"></a>

**Mệnh đề 1.4 · Tính dương, tuyến tính và bảo toàn hằng**

Với $\alpha,\beta\in\mathbb R$, $m\le f\le M$ trên giá của $w$,

$
M_w[\alpha f+\beta g]=\alpha M_w[f]+\beta M_w[g],\qquad
M_w[1]=1,\qquad m\le M_w[f]\le M .
$

**Chứng minh.**

Đặt $W=\int_I w>0$. Tính tuyến tính của tích phân cho

$
M_w[\alpha f+\beta g]=\frac{\alpha\int_I fw+\beta\int_I gw}{W}.
$

Vì $w\ge0$, $mW\le\int_I fw\le MW$. Chia cho $W$ suy ra cận. Chọn $m=M=1$ cho bảo toàn hằng và $m=0$ cho tính dương.

$\square$

<a id="lem-weighted-average"></a>

**Bổ đề 1.2 · Trung bình địa phương**

Giả sử $w\ge0$ khả tích trên $I$, $m=\int_I w>0$, giá của $w$ nằm cách $x$ không quá $d$. Với $f\in C(I)$,

$
\left|\frac1m\int_I fw-f(x)\right|\le\omega_f(d).
$

**Chứng minh.**

Từ $\int_I w=m$ và $w\ge0$,

$
\begin{aligned}
|M_w[f]-f(x)|\\
&=\left|\frac1m\int_I(f(s)-f(x))w(s)\,\mathrm ds\right|\\
&\le\frac1m\int_{\operatorname{supp} w}|f(s)-f(x)|w(s)\,\mathrm ds\\
&\le\frac{\omega_f(d)}m\int_I w(s)\,\mathrm ds=\omega_f(d).
\end{aligned}
$

Bước cuối dùng $|s-x|\le d$ trên giá của $w$.

$\square$

<a id="prp-symmetry"></a>

**Mệnh đề 1.5 · Triệt tiêu mômen lẻ nhờ đối xứng**

Giả sử $\operatorname{supp}w\subseteq[t-d,t+d]\subseteq I$, $w(t+s)=w(t-s)$ với $0\le s\le d$. Khi đó $M_w[x-t]=0$ và với $f\in C^2(I)$,

$
|M_w[f]-f(t)|\le\tfrac12\|f''\|_\infty M_w[(x-t)^2].
$

**Chứng minh.**

Đổi biến $x=t\pm s$ trên hai nửa đoạn, ta được

$
\int_I(x-t)w(x)\,\mathrm dx=\int_0^d s\{w(t+s)-w(t-s)\}\,\mathrm ds=0.
$

Lấy trung bình hai vế của khai triển Taylor bậc một quanh $t$,

$
\begin{aligned}
M_w[f]-f(t)&=f'(t)M_w[x-t]+M_w[R_1]=M_w[R_1],\\
|M_w[R_1]|&\le M_w[|R_1|]\le\tfrac12\|f''\|_\infty M_w[(x-t)^2].
\end{aligned}
$

Đẳng thức đầu giải thích vai trò của tính đối xứng trước khi lấy trị tuyệt đối.

$\square$

<a id="exm-half"></a>

**Ví dụ 1.6 · Khi chỉ còn một sườn**

Trọng số $w(s)=1-s/h$ trên $[0,h]$ có tích phân $h/2$. Tích phân $sw(s)$ là $h^2/2-h^2/3=h^2/6$. Trung bình vị trí bằng $h/3$. Giá trị này giải thích độ lệch của cảm biến tại đầu trái.

Trên hình chữ nhật, Fubini cho phép đổi thứ tự hai tích phân nếu hàm liên tục, hoặc đo được và tích phân trị tuyệt đối hữu hạn trong nghĩa Lebesgue. Khi hàm liên tục, tổng Riemann hai chiều xấp xỉ cả hai tích phân lặp với sai số không quá diện tích nhân dao động cực đại trên ô, tiến về 0. Với tam giác, nhân thêm hàm chỉ thị miền rồi dùng bản Lebesgue. Xem [cách đổi thứ tự](../appendices/proof-techniques.md#doi-thu-tu).

## Ước lượng đều và phép cộng sai số

<a id="def-big-o"></a>

**Định nghĩa 1.13 · Cận tiệm cận đều theo chỉ số**

Cho tham số $h>0$ tiến về 0 trong một tập $D\subset(0,\infty)$ nhận 0 làm điểm tụ, tức là $D\cap(0,\delta)\ne\varnothing$ với mọi $\delta>0$. Với mỗi $h\in D$ cho một tập chỉ số $J_h\ne\varnothing$. Ta viết $E_i(h)=O(h^p)$ **đều theo $i$** nếu

$
\exists C,h_0>0\ \forall h\in D\cap(0,h_0)\ \forall i\in J_h,\qquad
|E_i(h)|\le Ch^p.
$

Hằng số $C$ có thể phụ thuộc hàm và đoạn đang xét, độc lập cả $h$ lẫn $i$.

**Áp dụng cho phép chia đều.** Chia $[a,b]$ thành $n-1$ đoạn con cùng độ dài $h=\ell/(n-1)$ với $\ell=b-a$. Mỗi đoạn con còn được gọi là một ô trong tính toán số. Nếu $|e|\le Ch^p$ trên từng ô với cùng $C$, supremum toàn miền vẫn bị chặn bởi $Ch^p$. Nếu mỗi tích phân sai $Ch^p$, tổng sai có thể tới $(n-1)Ch^p$. Hãy ghi rõ ta lấy max hay cộng.

Bất đẳng thức tam giác cho $|\sum_{i=1}^n h a_i|\le(\ell+h)\max_i|a_i|$. Nếu chỉ $m$ hạng khác 0, thay $\ell+h$ bằng $mh$. Với $m$ cố định, một sai số $O(h)$ ở các hạng đó đóng góp $O(h^2)$ vào tổng có trọng số.

<a id="exm-count"></a>

**Ví dụ 1.7 · Phân biệt tổng, cực đại và diện tích**

Chia $[0,1]$ thành 10 ô. Hai ô ngoài sai $0{,}1$, tám ô trong sai $0{,}01$. Sai số lớn nhất là $0{,}1$, tổng là $0{,}28$ và tích phân của hàm sai số hằng trên ô là $0{,}028$. Với $h=1/N$ công thức cuối trở thành $3h^2-2h^3$. Chỉ hai ô đạt sai số bậc một nên tích phân vẫn đạt bậc hai.

![H1.5 · Tổng thường và tổng có trọng số h tăng khác nhau khi mọi nút hoặc chỉ hai đầu cùng đóng góp.](../assets/figs/ch01_fig05_counting_lemma.svg)

## Bài tập cuối chương

### Củng cố và đọc bài báo

1. Tính trung bình của $s^2$ với $w(s)=1-s/h$ trên $[0,h]$. Dùng Taylor chặn sai số của $e^s$ so với $1+s$ khi $0\le s\le h\le1$.
2. Tìm supremum và maximum của $1-t$ trên $(0,1)$. Giải thích vì sao chỉ bỏ hai điểm biên trong Lemma 1 không nhất thiết cải thiện supremum.

3. Tính dao động của $f(t)=t^2$ trên hai cửa sổ dài $d=1/4$ sát hai đầu đoạn đơn vị. Đối chiếu giá trị đo với $\omega_f(d)$. Trong Mục 2, Lemma 1–2 và Mục 3, Lemma 3–4 [[perfilieva2024volterra](../references.md#ref-perfilieva2024volterra)], xác định chỗ cần chặn đều theo ô và chỗ chỉ cần một tích phân.
4. Tính $\omega_f(d)$ cho $f(t)=3t-1$ trên $[0,1]$, $d\ge0$.

5. Với $0<d<1$, tính môđun của $\sqrt t$ trên đoạn đơn vị.
6. Dãy $t^m$ có hội tụ đều trên $[0,1/2]$ không?

7. Chứng minh $\omega_f(d+e)\le\omega_f(d)+\omega_f(e)$ trên một đoạn.
8. Trung bình của hàm lẻ trên $[-h,h]$ với trọng số chẵn khả tích không âm, khối lượng dương, là bao nhiêu?

9. **Tự dẫn xuất.** Tính mômen hai của nón đầy đủ quanh tâm.
10. Trên $N=1/h$ ô, mỗi sai số không quá $3h^2$. Chặn tổng và tổng nhân bước.

11. Cho hai ô có sai số $h$ và các ô còn lại sai số $h^2$. Tính tổng có trọng số $h$.
12. Trên $[0,1]$, vì sao $\sqrt t$ là Hölder bậc $1/2$ và không là Lipschitz?

13. Cho $f_m(t)=mt/(1+m^2t^2)$ trên $[0,1]$. Kiểm tra hội tụ điểm và đều.
14. Nếu $\omega_f(d)\le C d^{1+\eta}$ với $\eta>0$, chứng minh $f$ hằng.

[Đối chiếu bài 1–14](../appendices/solutions.md#giai-tich-thuc)

<a id="luyen-01"></a>

### Rolle, Taylor và trọng số

15. **Rolle trên một đa thức.** Tìm mọi điểm Rolle của $f(x)=x(x-1)(x-2)$ trên $[0,2]$. Trước khi giải, dự đoán số nghiệm bằng cách dùng thêm nghiệm $x=1$.
16. **Nghiệm kép.** Cho $f\in C^2[0,1]$, $f(0)=f'(0)=f(1)=0$. Chứng minh tồn tại $\xi$ trong khoảng để $f''(\xi)=0$.
17. **Tạo hàm phụ.** Với $f\in C^2[0,b]$, $b>0$, tìm $C$ để $H(x)=f(x)-f(0)-xf'(0)-Cx^2$ bằng 0 tại $b$. Suy ra công thức Taylor bậc một bằng Rolle.
18. **Đánh giá có dấu.** Không tính trực tiếp $e^{0{,}1}$, hãy kẹp sai số khi dùng $1{,}1$ bằng hai số thập phân.
19. **Sai số trung bình.** Một thiết bị dùng trọng số $w(s)=2s/h^2$ trên $[0,h]$. Với $f(s)=3-2s+4s^2$, tính sai lệch so với $f(0)$ và tìm tâm làm mất sai số bậc một.
20. **Ảnh và nghịch ảnh.** Cho $f:[-2,2]\to\mathbb R$, $f(x)=x^2$. Tìm $f((-1,2])$ và $f^{-1}((1,4])$.
21. **Bao đóng tương đối.** Tìm bao đóng của $(0,1)$ trong từng tập $X=\mathbb R$, $X=(0,2]$ và $X=(0,1)$.

[Đối chiếu bài 15–21](../appendices/solutions.md#loi-01)
