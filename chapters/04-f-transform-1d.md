# Chương 4 · Phân hoạch mờ và phép biến đổi F một biến

[Mục lục](../README.md) · [Văn bản Raw](https://raw.githubusercontent.com/stoanhoc-07/fuzzy-transform-volterra/main/chapters/04-f-transform-1d.md) · [Nguồn](../references.md)

| Buổi | Câu hỏi chính | Tự dựng lại | Vận dụng |
|---|---|---|---|
| [1](#tap-mo-co-so) | Từ độ thuộc đi tới hệ số và hàm tái tạo thế nào? | Tính ba trung bình của P4. | Làm lại với $g(t)=2t-1$ và so với mẫu. |
| [2](#hoi-tu-p06) | Vì sao biên quyết định bậc sai số? | Dùng mômen bậc một trong Taylor. | Thử $f(t)=t^2(1-t)^2$ tại cả hai đầu. |

<a id="tap-mo-co-so"></a>

## Từ tập nền đến tập mờ

Chương này dùng **P06** để chỉ bài của Irina Perfilieva [[perfilieva2006](../references.md#ref-perfilieva2006)] và **P24** để chỉ bài về Volterra [[perfilieva2024volterra](../references.md#ref-perfilieva2024volterra)]. Các số hiệu Definition, Lemma và Theorem kèm P06 là số hiệu trong bài gốc. Ta xây dựng trước phép biến đổi trên một phân hoạch bất kỳ rồi mới chuyên biệt hóa cho P24.

<a id="def-membership"></a>

**Định nghĩa 4.1 · Tập mờ và hàm thuộc**

Cho tập nền $U\ne\varnothing$. **Tập mờ** (*fuzzy set*) $A$ trên $U$ được xác định bởi **hàm thuộc** (*membership function*) $\mu_A:U\to[0,1]$ [[zadeh1965](../references.md#ref-zadeh1965), p. 338]. Số $\mu_A(x)$ là **mức thuộc** của đối tượng $x$ vào $A$. Ta đồng nhất $A$ với $\mu_A$, viết $A(x)=\mu_A(x)$ và ký hiệu

$
\mathcal F(U)=[0,1]^U=\{\mu:U\longrightarrow[0,1]\}.
$

Tập rõ $E\subseteq U$ ứng với $\mu_E=\mathbf1_E$ của [Định nghĩa 1.1](01-real-analysis.md#def-universe). Tập rỗng và toàn thể tập nền tương ứng với hai hàm hằng $0$ và $1$.

<a id="exm-finite-fuzzy"></a>

**Ví dụ 4.1 · Một tập nền hữu hạn**

Cho $U=\{u_1,u_2,u_3\}$ là ba mẫu vật. Hai thuộc tính mờ $A$ và $B$ có bảng mức thuộc sau.

| Đối tượng | $A$ | $B$ | $\min(A,B)$ | $\max(A,B)$ |
|---|---:|---:|---:|---:|
| $u_1$ | 0,2 | 0,7 | 0,2 | 0,7 |
| $u_2$ | 1 | 0,4 | 0,4 | 1 |
| $u_3$ | 0,6 | 0,6 | 0,6 | 0,6 |

Tổng $A(u_1)+A(u_2)+A(u_3)=1{,}8$. Hàm thuộc không chịu điều kiện tổng bằng 1 theo các đối tượng. Điều kiện tổng bằng 1 trong phân hoạch mờ sẽ xét nhiều **tập mờ** tại cùng **một** đối tượng.

<a id="def-fuzzy-order"></a>

**Định nghĩa 4.2 · Bao hàm và phép toán trên tập mờ**

Với $A,B\in\mathcal F(U)$, $A\subseteq B$ nghĩa là $\forall x\in U,\ A(x)\le B(x)$. Hai tập mờ bằng nhau khi chúng bao hàm nhau. Các phép giao, hợp và bù chuẩn được định nghĩa từng điểm,

$
\begin{aligned}
(A\cap B)(x)&=\min\{A(x),B(x)\},\\
(A\cup B)(x)&=\max\{A(x),B(x)\},\\
A^c(x)&=1-A(x).
\end{aligned}
$

Với tập rõ, ba công thức trả về đúng hàm chỉ thị của giao, hợp và phần bù. Với $A(u_3)=0{,}6$, ta có $(A\cap A^c)(u_3)=0{,}4$ và $(A\cup A^c)(u_3)=0{,}6$. Vì thế không thể chuyển nguyên mọi đẳng thức của đại số tập rõ sang tập mờ.

<a id="def-cut-fuzzy"></a>

**Định nghĩa 4.3 · Độ cao, tính chuẩn, lõi, giá và lát cắt**

Với $A\in\mathcal F(U)$, đặt

$
\begin{aligned}
\operatorname{hgt} A&=\sup_{x\in U}A(x),&
\operatorname{core} A&=\{x\in U:A(x)=1\},\\
A_\alpha&=\{x\in U:A(x)\ge\alpha\},&
A_\alpha^+&=\{x\in U:A(x)>\alpha\}.
\end{aligned}
$

Hai tập cuối là **lát cắt mức** $\alpha$ và **lát cắt mạnh** tại $\alpha\in[0,1]$. Theo quy ước này $A_0=U$, còn $A_0^+=\{A>0\}$ là miền dương. Trong sách, $A$ là **chuẩn** (*normal*) nếu $\operatorname{core} A\ne\varnothing$. Độ cao bằng 1 chưa bảo đảm đạt 1, chẳng hạn $A(x)=x$ trên $U=(0,1)$.

Khi $U$ có mêtric, **giá** của $A$ là $\operatorname{supp}_U A=\overline{A_0^+}^{\,U}$ theo [Định nghĩa 1.6](01-real-analysis.md#def-domain). Một số quy ước dùng chính miền dương làm giá. Khi $U$ chỉ là một tập, ta dùng $A_0^+$ mà chưa lấy bao đóng.

<a id="prp-fuzzy-cuts"></a>

**Mệnh đề 4.1 · Các lát cắt xác định duy nhất tập mờ**

Với $0<\alpha\le\beta\le1$,

$
A_\beta\subseteq A_\alpha,\qquad
A(x)=\sup\bigl(\{\alpha\in(0,1]:x\in A_\alpha\}\cup\{0\}\bigr).
$

Hơn nữa $(A\cap B)_\alpha=A_\alpha\cap B_\alpha$ và $(A\cup B)_\alpha=A_\alpha\cup B_\alpha$.

**Chứng minh.**

Điều kiện $A(x)\ge\beta$ kéo theo $A(x)\ge\alpha$. Với $x$ cố định, tập các mức dương chứa $x$ chính là $(0,A(x)]$ nếu $A(x)>0$, còn nếu $A(x)=0$ thì tập đó rỗng. Lấy supremum sau khi thêm $0$ cho công thức khôi phục. Cuối cùng

$
\begin{aligned}
\min(A(x),B(x))\ge\alpha
&\iff A(x)\ge\alpha\ \text{và}\ B(x)\ge\alpha,\\
\max(A(x),B(x))\ge\alpha
&\iff A(x)\ge\alpha\ \text{hoặc}\ B(x)\ge\alpha.
\end{aligned}
$

$\square$

**Tính lồi.** Với $U$ là tập lồi trong một không gian vectơ thực, $A$ được gọi là tập mờ lồi nếu

$
A((1-\theta)x+\theta y)\ge\min\{A(x),A(y)\}
\quad(x,y\in U,\ 0\le\theta\le1).
$

Điều này tương đương mọi lát cắt dương đều lồi. Thật vậy, với $x,y\in A_\alpha$, vế phải ít nhất bằng $\alpha$. Chiều ngược lại, chọn $\alpha=\min(A(x),A(y))$ khi số này dương. Khi nó bằng 0, bất đẳng thức tự đúng. Trên $\mathbb R$, các lát cắt lồi khác rỗng là các tập có tính chất khoảng.

<a id="exm-alpha"></a>

**Ví dụ 4.2 · Cắt một tam giác không đối xứng**

Hàm thuộc tăng tuyến tính từ 0 tới 1 trên $[1,3]$, giảm từ 1 tới 0 trên $[3,4]$ và bằng 0 bên ngoài. Giải $(x-1)/2\ge r$ bên trái, $4-x\ge r$ bên phải. Lát mức $0<r\le1$ là $[1+2r,4-r]$. Lõi là $\{3\}$ và giá là $[1,4]$. Chẳng hạn $r=0{,}6$ cho $[2{,}2\,;\,3{,}4]$. Mức thuộc tại một điểm và trung bình F của cả một hàm là hai đại lượng khác nhau.

## Ví dụ về phép đo

Nếu thiết bị chỉ cho biết trung bình quanh mỗi nút, ta vẫn nối được các số đo bằng đoạn thẳng. Nút trên đồ thị thu được nằm tại **trung bình**. Để đo khoảng cách tới giá trị hàm ta cần biết hình dạng của vùng lấy trung bình.

Lấy mẫu tại một nút chỉ dùng một phép đo. Lấy trung bình cho phép nhiều sai lệch trái dấu bù nhau. Nếu tất cả thiết bị cùng lệch một hằng số, cả hai phương pháp vẫn giữ nguyên độ lệch đó. Xem [phụ lục xác suất](../appendices/probability.md) để phân biệt nhiễu độc lập và sai lệch chung.

<a id="exm-observe"></a>

**Ví dụ 4.3 · Hai cách lấy một giá trị đại diện**

Một cảm biến trả ba số $4,10,4$ tại ba thời điểm cách đều. Lấy mẫu giữa được 10. Nếu xem tín hiệu là đường nối đoạn và dùng nón tam giác tâm ở mẫu giữa, trung bình là $(4+4\cdot10+4)/6=8$. Nếu chỉ có ba khối lượng rời rạc $1,2,1$ thì trung bình là $(4+20+4)/4=7$. Cả ba con số đều có nghĩa. Phải chỉ rõ đối tượng được tích phân. Ta sẽ suy ra các trọng số $1,4,1$ dưới đây.

![H4.1 · Với nhiễu đều trên 4096 ô và 21 nút, đường trung bình bám sát tín hiệu hơn các mẫu nhiễu ở hai mức biên độ.](../assets/figs/ch04_fig01_averaging_vs_sampling.svg)

<a id="phan-hoach-p06"></a>

## Phân hoạch mờ trên tập nền và trên đoạn

<a id="def-ruspini"></a>

**Định nghĩa 4.4 · Phân hoạch mờ theo điều kiện Ruspini**

Cho $U$ bất kỳ. Họ hữu hạn $\mathcal A=(A_1,\ldots,A_n)$ các tập mờ khác rỗng trên $U$ thỏa **điều kiện Ruspini** khi

$
\forall x\in U,\qquad \sum_{i=1}^n A_i(x)=1.
$

Nếu $E_i$ đôi một rời nhau, khác rỗng và $\bigcup_i E_i=U$ thì họ $\mathbf1_{E_i}$ thỏa điều kiện trên. Họ mờ cho phép nhiều mức thuộc dương tại cùng điểm. Chẳng hạn $A_1=A_2=1/2$ thỏa điều kiện tổng nhưng không có điểm đạt mức 1. Để xấp xỉ trên đoạn, P06 đặt thêm các điều kiện sau.

<a id="def-partition"></a>

**Định nghĩa 4.5 · Phân hoạch mờ của đoạn theo Perfilieva**

Chọn $U=[a,b]$, $n\ge2$ và $a=x_1<\cdots<x_n=b$. Đặt $D_1=[a,x_2)$, $D_n=(x_{n-1},b]$, $D_i=(x_{i-1},x_{i+1})$ khi $1<i<n$. Họ $\mathcal A=(A_i)_{i=1}^n$ là **phân hoạch mờ của đoạn** nếu thỏa đồng thời năm điều kiện của Definition 1 [[perfilieva2006](../references.md#ref-perfilieva2006), p. 995], viết tường minh ở hai đầu đoạn.

| Điều kiện | Phát biểu |
|---|---|
| (1) Chuẩn tại điểm chia | $A_i:[a,b]\to[0,1]$ và $A_i(x_i)=1$ |
| (2) Địa phương | $A_i(x)=0$ với $x\in[a,b]\setminus D_i$ |
| (3) Liên tục | $A_i\in C([a,b])$ |
| (4) Đơn điệu nghiêm ngặt | $A_i$ tăng nghiêm ngặt trên $[x_{i-1},x_i]$ nếu $i>1$ và giảm nghiêm ngặt trên $[x_i,x_{i+1}]$ nếu $i<n$ |
| (5) Tổng bằng một | $\sum_{i=1}^n A_i(x)=1$ với mọi $x\in[a,b]$ |

Các $A_i$ gọi là **hàm cơ sở**. Mỗi hàm có một hoặc hai sườn, tức các phần tăng và giảm nói ở (4).

**Cách đọc điều kiện (2).** P06 đặt $x_0=a$, $x_{n+1}=b$. Nếu dùng nguyên khoảng mở $(x_{i-1},x_{i+1})$ ở hai biên, ta sẽ loại cả $x_1=a$ và $x_n=b$, trái với (1). Hai nửa khoảng $D_1,D_n$ ở đây giữ giá trị đỉnh theo các công thức biên ngay sau Definition 1. Chúng là miền dương, còn giá theo [Định nghĩa 4.3](#def-cut-fuzzy) là các đoạn đóng tương ứng.

<a id="prp-local-partition"></a>

**Mệnh đề 4.2 · Giá trị tại điểm chia và cấu trúc trên từng đoạn con**

Với [Định nghĩa 4.5](#def-partition), $A_i(x_j)=\delta_{ij}$ và các $A_i$ độc lập tuyến tính. Trên $[x_i,x_{i+1}]$ chỉ $A_i,A_{i+1}$ có thể khác 0 và $A_{i+1}(x)=1-A_i(x)$.

**Chứng minh.**

Tại $x_j$, từ (1) và (5) ta có

$
0=1-A_j(x_j)=\sum_{i\ne j}A_i(x_j),\qquad A_i(x_j)\ge0.
$

Mỗi số hạng bằng 0. Nếu $\sum_i c_iA_i=0$ thì tại $x_j$ ta được $\sum_i c_i\delta_{ij}=c_j=0$. Tại một điểm trong $(x_i,x_{i+1})$, điều kiện (2) loại mọi chỉ số ngoài $i,i+1$. Điều kiện (5) cho công thức trên, kể cả hai đầu theo tính liên tục.

$\square$

### Cách dựng trên phép chia bất kỳ

Trên $[x_i,x_{i+1}]$ đặt $h_i=x_{i+1}-x_i$ và $u=(x-x_i)/h_i$. Chọn hàm liên tục giảm nghiêm ngặt $\varphi_i:[0,1]\to[0,1]$ với $\varphi_i(0)=1$, $\varphi_i(1)=0$. Đặt

$
A_i(x)=\varphi_i(u),\qquad A_{i+1}(x)=1-\varphi_i(u),\qquad A_j(x)=0\quad(j\ne i,i+1).
$

Hai công thức từ hai phía cho cùng giá trị tại điểm chung, nên các hàm ghép liên tục. Chúng thỏa (1)–(5). Ngược lại, [Mệnh đề 4.2](#prp-local-partition) cho thấy mọi phân hoạch loại này đều biểu diễn được như trên bằng $\varphi_i(u)=A_i(x_i+h_i u)$.

<a id="exm-unequal-hat"></a>

**Ví dụ 4.4 · Tam giác trên ba điểm không cách đều**

Lấy $[a,b]=[0,3]$, $(x_1,x_2,x_3)=(0,1,3)$ và $\varphi_i(u)=1-u$. Khi đó

$
(A_1,A_2,A_3)(x)=
\begin{cases}
(1-x,x,0)&0\le x\le1,\\
(0,(3-x)/2,(x-1)/2)&1\le x\le3 .
\end{cases}
$

Tại $x=3/2$ ta có $(0,3/4,1/4)$. Đỉnh của $A_2$ ở $1$, còn trung điểm của giá $[0,3]$ là $3/2$. Hai sườn có độ dài khác nhau.

<a id="deu-p06"></a>

## Phân hoạch đều và hàm sinh

<a id="def-uniform-fuzzy"></a>

**Định nghĩa 4.6 · Hai điều kiện bổ sung cho phân hoạch đều**

Theo P06, tr. 995, ngoài (1)–(5) cần $n\ge3$, $x_i=a+(i-1)h$ với $h=(b-a)/(n-1)$ và hai điều kiện sau.

- **(6) Đối xứng.** $A_i(x_i-u)=A_i(x_i+u)$ với $0\le u\le h$, $2\le i\le n-1$.
- **(7) Tịnh tiến.** Với $2\le i\le n-1$ và $x\in[x_i,x_{i+1}]$, $A_i(x)=A_{i-1}(x-h)$ và $A_{i+1}(x)=A_i(x-h)$.

Ký hiệu $\mathcal A_h$ cho họ này. Khi cần chỉ rõ hình dạng, ta ghi thêm tên hàm sinh.

**Phản ví dụ.** Chọn các điểm cách đều và $\varphi_i(u)=1-u^2$ trên mọi đoạn con. Khi ấy $A_i(x_i-h/2)=1/4$, $A_i(x_i+h/2)=3/4$ với $1<i<n$. Họ này thỏa (1)–(5) nhưng vi phạm (6). Vì thế khoảng cách bằng nhau giữa các điểm chia chưa đủ.

<a id="lem-profile-mass"></a>

**Bổ đề 4.1 · Hàm sinh và tích phân của hàm cơ sở**

Với [Định nghĩa 4.6](#def-uniform-fuzzy) tồn tại một hàm $\varphi:[0,1]\to[0,1]$ liên tục, giảm nghiêm ngặt, $\varphi(0)=1$, $\varphi(1)=0$, thỏa $\varphi(u)+\varphi(1-u)=1$. Đặt

$
A_0(z)=\begin{cases}\varphi(|z|)&|z|\le1,\\0&|z|>1.\end{cases}
$

Khi ấy $A_i(x)=A_0((x-x_i)/h)$ trên $[a,b]$. Ngược lại, mỗi hàm sinh như vậy cho một phân hoạch đều. Khối lượng $m_i=\int_a^b A_i(x)\,\mathrm dx$ thỏa

$
m_1=m_n=h/2,\qquad m_i=h\quad(1<i<n).
$

Đẳng thức khối lượng là Lemma 1, (2)–(3) [[perfilieva2006](../references.md#ref-perfilieva2006), pp. 996-997].

**Chứng minh.**

Đặt $\varphi(u)=A_1(a+hu)$. Tịnh tiến liên tiếp các sườn phải cho $A_i(x_i+hu)=\varphi(u)$ với $i<n$. Đối xứng của $A_2$ và tổng trên $[x_1,x_2]$ cho

$
1=\varphi(u)+A_2(x_2-h(1-u))=\varphi(u)+\varphi(1-u).
$

Vậy mọi sườn trái, kể cả sườn của $A_n$, đều có dạng $1-\varphi(1-u)=\varphi(u)$ ở khoảng cách $hu$ từ đỉnh. Chiều ngược lại suy ra bằng cách thế công thức $A_0$ vào (1)–(7). Cuối cùng

$
2\int_0^1\varphi(u)\,\mathrm du
=\int_0^1[\varphi(u)+\varphi(1-u)]\,\mathrm du=1.
$

Đổi biến $u=|x-x_i|/h$ cho diện tích mỗi sườn bằng $h/2$. Ở biên có một sườn, ở trong có hai sườn.

$\square$

Từ đây $t_i$ và $x_i$ đều chỉ điểm chia thứ $i$. Dùng $t_i$ để đối chiếu P24. Với $n=2$ có thể dùng hai hàm tam giác ở hai đầu theo (1)–(5), còn thuật ngữ **đều theo P06** dành cho $n\ge3$.

<a id="prp-partition"></a>

**Mệnh đề 4.3 · Phân hoạch tam giác trên đoạn đóng**

Với hàm nón của [Định nghĩa 3.3](03-approximation.md#def-hat), $\sum_i A_i(t)=1$, $A_i(t_j)=\delta_{ij}$, và các hàm $A_i$ độc lập tuyến tính.

**Chứng minh.**

Với $t=t_k+\theta h$, $0\le\theta\le1$, ta có

$
\begin{aligned}
\sum_{i=1}^n A_i(t)&=A_k(t)+A_{k+1}(t)=(1-\theta)+\theta=1,\\
A_i(t_j)&=\max(0,1-|i-j|)=\delta_{ij}.
\end{aligned}
$

Nếu $\sum_i c_i A_i\equiv0$ thì $0=\sum_i c_i A_i(t_j)=c_j$ với mọi $j$. Đây là điều kiện độc lập tuyến tính.

$\square$

Một hàm sinh chẵn $A_0$ trên $[-1,1]$, kéo dài bằng 0 ngoài đoạn, cho $A_i(t)=A_0((t-t_i)/h)$, các nón kề là bản dịch của nhau trên phần miền chung. Với $r=|x|\le1$, ba lựa chọn là $1-r$, $(1+\cos(\pi r))/2$ và $1-3r^2+2r^3$. Thay $r$ và $1-r$ vào mỗi công thức, cộng lại đều được 1. Đạo hàm theo $r$ lần lượt là $-1,-\pi\sin(\pi r)/2,-6r(1-r)$ nên cả ba cùng giảm. Giá nón trong dài $2h$, biên chỉ còn $h$. Các hằng số mômen sau đây dành cho tam giác.

![H4.2 · Ba hình dạng cùng cho tổng bằng 1 trên lưới sáu nút. Nón biên chỉ có một sườn.](../assets/figs/ch04_fig02_partition_families.svg)

<a id="ft-tich-phan"></a>

## Biến đổi F tích phân và phép tái tạo

Trở lại một phân hoạch $\mathcal A$ bất kỳ của [Định nghĩa 4.5](#def-partition). Trong mục này $A_i$ không nhất thiết là tam giác. Vì $A_i(x_i)=1$ và $A_i$ liên tục nên $A_i>1/2$ trong một lân cận tương đối của $x_i$ có độ dài dương. Do đó $m_i=\int_a^b A_i(s)\,\mathrm ds>0$, kể cả ở hai đầu.

<a id="def-ft"></a>

**Định nghĩa 4.7 · Phép biến đổi F trực tiếp**

Với $f\in C([a,b])$, **phép biến đổi F trực tiếp dạng tích phân** (*direct integral F-transform*) theo $\mathcal A$ là ánh xạ

$
\begin{aligned}
F_{\mathcal A}:C([a,b])&\longrightarrow\mathbb R^n,\\
f&\longmapsto (F_1[f],\ldots,F_n[f])^\top,\\
F_i[f]&=\frac{\int_a^b f(s)A_i(s)\,\mathrm ds}{\int_a^b A_i(s)\,\mathrm ds}.
\end{aligned}
$

Mỗi $F_i$ là một phiếm hàm tuyến tính, $F_i[f]$ là **thành phần** thứ $i$. Ký hiệu $F_n[f]$ của P06 cho **cả bộ** hệ số được viết thành $F_{\mathcal A}f$ để tránh nhầm với thành phần cuối. Xem Definition 2, (4)–(8) [[perfilieva2006](../references.md#ref-perfilieva2006), pp. 997-998].

Với phân hoạch đều, [Bổ đề 4.1](#lem-profile-mass) cho

$
\begin{aligned}
F_1[f]&=\frac2h\int_a^{x_2} f A_1,\qquad F_n[f]=\frac2h\int_{x_{n-1}}^b f A_n,\\
F_i[f]&=\frac1h\int_{x_{i-1}}^{x_{i+1}}f A_i\quad (1<i<n).
\end{aligned}
$

Ở đây $\int_l^r f A_i$ viết tắt cho $\int_l^r f(s)A_i(s)\,\mathrm ds$.

<a id="def-reconstruct"></a>

**Định nghĩa 4.8 · Tái tạo và phép biến đổi F ngược**

Đặt $V_{\mathcal A}=\operatorname{span}\{A_1,\ldots,A_n\}\subset C([a,b])$ và $\mathbf A(x)=(A_1(x),\ldots,A_n(x))^\top$. **Toán tử tái tạo** $R_{\mathcal A}:\mathbb R^n\to V_{\mathcal A}$ và **phép biến đổi F ngược** của $f$ theo Definition 3 [[perfilieva2006](../references.md#ref-perfilieva2006), p. 1000] được cho bởi

$
\begin{aligned}
(R_{\mathcal A}\mathbf c)(x)&=\mathbf A(x)^\top\mathbf c=\sum_i c_iA_i(x),\\
(Q_{\mathcal A}f)(x)&=(R_{\mathcal A}F_{\mathcal A}f)(x)=\sum_i F_i[f]A_i(x).
\end{aligned}
$

P06 ký hiệu hàm cuối là $f_{F,n}$. Tại $x_i$, $Q_{\mathcal A}f(x_i)=F_i[f]$. Nói chung $F_i[f]\ne f(x_i)$ nên thuật ngữ “ngược” ở đây chỉ công thức tái tạo.

<a id="prp-ft-norm"></a>

**Mệnh đề 4.4 · Tuyến tính, thứ tự, giá trị cục bộ và ổn định**

Trang bị $\mathbb R^n$ chuẩn max. Các toán tử $F_{\mathcal A},R_{\mathcal A},Q_{\mathcal A}$ tuyến tính, dương, bảo toàn hằng và có chuẩn 1. $R_{\mathcal A}$ là đẳng cự lên $V_{\mathcal A}$. Với $S_i=\operatorname{supp}_{[a,b]}A_i$,

$
\min_{s\in S_i} f(s)\le F_i[f]\le \max_{s\in S_i} f(s),\qquad
F_i[f]=f(\xi_i)\ \text{với một }\xi_i\in S_i .
$

**Chứng minh.**

Với phân hoạch cố định, tính tuyến tính của tích phân cho

$
F_i[\alpha f+\beta g]=\frac{\alpha\int_a^b fA_i+\beta\int_a^b gA_i}{m_i}
=\alpha F_i[f]+\beta F_i[g].
$

Từ $A_i\ge0$, $f\le g$ kéo theo $F_i[f]\le F_i[g]$. Kết hợp $F_i[1]=1$ với [Mệnh đề 1.4](01-real-analysis.md#prp-weight-order) cho hai cận cục bộ. Vì $S_i$ là đoạn và $f$ liên tục, định lý giá trị trung gian cho $\xi_i$.

Với $R_{\mathcal A}$, tính tuyến tính và dương do tổng hữu hạn với trọng số không âm. Theo [Mệnh đề 4.2](#prp-local-partition),

$
\begin{aligned}
\|F_{\mathcal A}f\|_\infty&\le\|f\|_\infty,\qquad R_{\mathcal A}\mathbf1=1,\\
|(R_{\mathcal A}\mathbf c)(x)|&\le\sum_i A_i(x)|c_i|\le\|\mathbf c\|_\infty,\\
\|R_{\mathcal A}\mathbf c\|_\infty&\ge\max_i|(R_{\mathcal A}\mathbf c)(x_i)|=\|\mathbf c\|_\infty .
\end{aligned}
$

Ảnh của $R_{\mathcal A}$ là $V_{\mathcal A}$ theo định nghĩa bao tuyến tính. Do $Q_{\mathcal A}=R_{\mathcal A}F_{\mathcal A}$, ba chuẩn đều không vượt 1. Thử hàm hằng 1 và vectơ $\mathbf1$ cho dấu bằng.

$\square$

<a id="prp-ft-integral"></a>

**Mệnh đề 4.5 · Bảo toàn tích phân và tính đối xứng**

Với $f,g\in C([a,b])$,

$
\int_a^b Q_{\mathcal A}f=\int_a^b f,\qquad
\langle Q_{\mathcal A}f,g\rangle_{2}
=\sum_i m_iF_i[f]F_i[g]=\langle f,Q_{\mathcal A}g\rangle_2.
$

**Chứng minh.**

Đổi thứ tự tổng hữu hạn và tích phân,

$
\begin{aligned}
\int_a^b Q_{\mathcal A}f
&=\sum_i m_iF_i[f]=\int_a^b f(s)\sum_i A_i(s)\,\mathrm ds=\int_a^b f,\\
\int_a^b (Q_{\mathcal A}f)g
&=\sum_i F_i[f]\int_a^b A_i g=\sum_i m_i F_i[f]F_i[g].
\end{aligned}
$

Đổi chỗ $f,g$ trong tổng cuối không làm thay đổi giá trị.

$\square$

<a id="lem-mean-p06"></a>

**Bổ đề 4.2 · Biểu diễn bằng tích phân trên một đoạn con**

Với $f\in C([a,b])$ và $1<i<n$, tồn tại $c_-\in[x_{i-1},x_i]$, $c_+\in[x_i,x_{i+1}]$ sao cho

$
F_i[f]=\frac1{m_i}\int_{c_-}^{c_+} f(s)\,\mathrm ds.
$

Tại $i=1$ đặt $c_-=a$, tại $i=n$ đặt $c_+=b$, chỉ tìm đầu mút còn lại. Khi phân hoạch đều, đây là Lemma 3 [[perfilieva2006](../references.md#ref-perfilieva2006), p. 999].

**Chứng minh.**

Với $0<r\le1$, lát cắt $\{A_i\ge r\}$ là một đoạn $[l(r),u(r)]$ chứa $x_i$. Hai đầu mút là các hàm đơn điệu theo $r$. Viết $A_i(s)=\int_0^1\mathbf1_{\{A_i(s)\ge r\}}\,\mathrm dr$. Vì $f$ bị chặn, định lý Fubini cho

$
\int_a^b fA_i
=\int_0^1\left(\int_{l(r)}^{x_i} f(s)\,\mathrm ds+\int_{x_i}^{u(r)}f(s)\,\mathrm ds\right)\mathrm dr .
$

Hàm $L(c)=\int_c^{x_i}f$ liên tục trên $[x_{i-1},x_i]$. Do $\min L\le\int_0^1 L(l(r))\,\mathrm dr\le\max L$, tồn tại $c_-$ sao cho tích phân giữa bằng $L(c_-)$. Lập luận tương tự cho $R(c)=\int_{x_i}^c f$ cho $c_+$. Ở biên, phần tích phân ứng với sườn khuyết bằng 0. Cộng hai phần rồi chia $m_i$.

$\square$

Các mốc $c_-,c_+$ có thể phụ thuộc $f$. Công thức trên chia cho $m_i$, không có giả thiết $c_+-c_-=m_i$.

## Trường hợp tam giác đều của P24

Khi $x_i=t_i$ cách đều và hàm sinh tam giác, $V_{\mathcal A}=S_h$. Từ đây viết $F_h,R_h,Q_h$ cho ba ánh xạ tương ứng. Đối chiếu Definition 1–3, Example 1 và (2)–(5) [[perfilieva2024volterra](../references.md#ref-perfilieva2024volterra), pp. 3-4].

<a id="prp-weight-matrix"></a>

**Mệnh đề 4.6 · Ma trận lấy trung bình lần thứ hai**

Với $f=R_h\mathbf y$, viết $c_i=F_i[f]$. Khi đó

$
c_1=\frac{2y_1+y_2}{3},\qquad
c_i=\frac{y_{i-1}+4y_i+y_{i+1}}6\quad(1<i<n),\qquad
c_n=\frac{y_{n-1}+2y_n}{3}.
$

**Chứng minh.**

Đổi biến $s=t_i+h\theta$ trên ô bên phải và $s=t_i-h\theta$ trên ô bên trái. Với mỗi sườn tồn tại,

$
\begin{aligned}
I_\pm&=h\int_0^1[y_i(1-\theta)+y_{i\pm1}\theta](1-\theta)\,\mathrm d\theta\\
&=h\left[y_i\int_0^1(1-\theta)^2\,\mathrm d\theta+y_{i\pm1}\int_0^1(\theta-\theta^2)\,\mathrm d\theta\right]\\
&=h(y_i/3+y_{i\pm1}/6).
\end{aligned}
$

Chia cho $m_i$ sau khi cộng các sườn,

$
\begin{aligned}
c_i&=\frac{I_-+I_+}{h}=\frac{y_{i-1}}6+\frac{2y_i}3+\frac{y_{i+1}}6\quad(1<i<n),\\
c_1&=\frac{h(y_1/3+y_2/6)}{h/2},\qquad c_n=\frac{h(y_n/3+y_{n-1}/6)}{h/2}.
\end{aligned}
$

$\square$

<a id="exm-discrete"></a>

**Ví dụ 4.5 · Tính tay trên năm số đo**

Trên $[0,4]$ lấy $h=1$ và $\mathbf y=(2,5,8,5,0)^T$. Giả sử hàm đầu vào affine trên mỗi ô. Hai đầu cho $(4+5)/3=3$ và $(5+0)/3=5/3$. Ba nút trong cho $(2+20+8)/6=5$, $(5+32+5)/6=7$ và $(8+20+0)/6=14/3$. Tại $t=1{,}5$,

$
Q_h f(t)=\tfrac12\cdot 5+\tfrac12\cdot7=6,\qquad f(t)=\tfrac12(5+8)=6{,}5.
$

Sai số có dấu $Q_h f-f=-0{,}5$. Nếu chỉ thay số đo 8 thành 11, vectơ F tăng $(0,1/2,2,1/2,0)^T$. Tại điểm đang xét, kết quả tăng $1{,}25$.

**Thử trên hình.** Thay từng số đo và kiểm tra dự đoán trên. Chỉ số dưới của $y$ trên bảng điều khiển là tọa độ thời gian $0,\ldots,4$, tức $y_0$ trên hình tương ứng $y_1$ trong vectơ.

**Dự đoán.** Nếu chỉ tăng số đo giữa một đơn vị, những hệ số nào đổi?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Đọc ba trọng số của phép lấy trung bình tại một nút trong.

<a id="exm-ft-three"></a>

**Ví dụ 4.6 · So sánh hai phép xấp xỉ với ba nút**

Trên $[0,1]$, $h=1/2$, dùng $F_i[s]=t_i+\mu_{i1}$ và $F_i[s^2]=t_i^2+2t_i\mu_{i1}+\mu_{i2}$.

| $f$ | $F_1$ | $F_2$ | $F_3$ |
|---|---:|---:|---:|
| $1$ | $1$ | $1$ | $1$ |
| $s$ | $1/6$ | $1/2$ | $5/6$ |
| $s^2$ | $1/24$ | $7/24$ | $17/24$ |

Tại $1/4$, $Q_h(s^2)$ bằng $(1+7)/48=1/6$, nội suy bằng $1/8$, hàm đúng bằng $1/16$. Với $\mathbf c=(0,1/2,1)^T$, $R_h\mathbf c(t)=t$ nhưng $F_h R_h\mathbf c\ne\mathbf c$. Hơn nữa $Q_h t=1/6+2t/3$, nên $(Q_h^2 t)(0)=1/6+1/9\ne1/6$. Do đó $Q_h$ không phải phép chiếu.

**Thử trên hình.** Chọn một nón biên rồi một nón trong. Chuyển giữa $t$ và $t^2$, sau đó chọn hiển thị sai số. Hãy so diện tích vùng tô với khối lượng của nón.

**Dự đoán.** Chọn $f(t)=t$. Hệ số đầu và cuối lệch theo cùng chiều không?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Đối chiếu tâm của hai nửa nón với hai đầu đoạn.

![H4.4 · Trên sáu nút, so sánh mẫu, trung bình và đường tái tạo của hàm bậc nhất và bình phương.](../assets/figs/ch04_fig04_components.svg)

<details>
<summary>Thử trên hình H4.4 · Thay số nút và quan sát sai số hai đầu</summary>
<p><strong>Dự đoán.</strong> Tăng số nút thì khoảng cách giữa mẫu và trung bình ở biên giảm ra sao?</p>
*Hình động có trong bản Quarto.*
<p><strong>Giải thích.</strong> So sánh sai lệch hai đầu sau khi giảm nửa độ dài mỗi đoạn.</p>
</details>

![H4.8 · Ma trận ba đường chéo trộn các hệ số lân cận. Tái tạo lần thứ hai làm thay đổi hàm bình phương.](../assets/figs/ch04_fig08_not_projection.png)

<a id="p4-nguon"></a>

### P4 và ba số trung bình của nguồn

Cho $g(t)=t$ trên $[0,1]$, $t_1=0,t_2=1/2,t_3=1$ và ba nón tam giác đều. Hãy dự đoán dấu của $G_1-g(0)$ từ vị trí miền lấy trung bình. Trên $[0,1/2]$ ta có $A_1(t)=1-2t$, còn bên ngoài thì $A_1=0$. Vì thế

$
m_1=[t-t^2]_0^{1/2}=\frac14,\quad
G_1=\frac{\int_0^{1/2}t(1-2t)\,\mathrm dt}{m_1}
=4\left[\frac{t^2}{2}-\frac{2t^3}{3}\right]_0^{1/2}=\frac16.
$

Đổi biến $t=1-s$ trong tích phân thứ ba cho $G_3=1-G_1=5/6$. Đối xứng quanh $1/2$ cho $\int_0^1(t-1/2)A_2(t)\,\mathrm dt=0$, tức $G_2=1/2$. Do đó

$
F_hg=(1/6,1/2,5/6)^T,\qquad R_h F_hg(t)=1/6+2t/3.
$

Sai số cực đại của nguồn tái tạo là $\max_{[0,1]}|1-2t|/6=1/6$, dù nội suy từ các **mẫu** có sai số bằng 0. Hãy giữ lại cột này cho [hệ ba hàng](08-convergence.md#p4-he).

## Bình phương tối thiểu

<a id="prp-ft-optimal"></a>

**Mệnh đề 4.7 · Thành phần F là hằng số tốt nhất trên một giá**

Với $f\in C(I)$ và $m_i>0$, phiếm hàm $\Phi_i(c)=\int_I (f-c)^2 A_i$ trên $\mathbb R$ có duy nhất một điểm cực tiểu $c=F_i[f]$.

**Chứng minh.**

Đặt $d=F_i[f]$. Theo định nghĩa, $\int_I(f-d)A_i=m_i d-dm_i=0$. Khai triển bình phương,

$
\begin{aligned}
\Phi_i(c)&=\int_I[(f-d)+(d-c)]^2A_i\\
&=\Phi_i(d)+2(d-c)\int_I(f-d)A_i+(d-c)^2\int_I A_i,\\
\Phi_i(c)-\Phi_i(d)&=m_i(c-d)^2\ge0.
\end{aligned}
$

Dấu bằng tương đương $c=d$ do $m_i>0$. Cũng từ đẳng thức này, $\Phi_i'(c)=2m_i(c-d)$ và $\Phi_i''(c)=2m_i>0$. Xem tiêu chuẩn cực tiểu trong Theorem 1 [[perfilieva2006](../references.md#ref-perfilieva2006), p. 998].

$\square$

<a id="exm-square-cost"></a>

**Ví dụ 4.7 · Chi phí khi dùng mẫu điểm**

Lấy $f(t)=t$ trên nửa nón trái $[0,h]$. Tại mẫu $c=0$, $\Phi_1(0)=h^3/12$. Chuyển sang $c=h/3$ làm giảm đúng $m_1(h/3)^2=h^3/18$. Giá trị nhỏ nhất $h^3/36$ vẫn dương vì hàm không hằng trên giá.

![H4.6 · Với hàm mũ, điểm cực tiểu của phiếm hàm bình phương nằm lệch khỏi mẫu nút trong.](../assets/figs/ch04_fig06_least_squares.svg)

<a id="toi-uu-p06"></a>

## Ba tiêu chuẩn bình phương tối thiểu

**Miền của biến cực tiểu.** Trong Theorem 1, P06 ghi khoảng từ $f(a)$ đến $f(b)$. Giáo trình xét $c\in\mathbb R$, hoặc giới hạn trong $[\min f,\max f]$ khi $f$ liên tục, vì [Mệnh đề 4.4](#prp-ft-norm) bảo đảm nghiệm thuộc đoạn này. Chẳng hạn $f(x)=x(1-x)$ trên $[0,1]$ có $f(0)=f(1)=0$, trong khi $\int_0^1 f A_i>0$. Ràng buộc $c\in[0,0]$ sẽ loại mất nghiệm của bài toán không ràng buộc.

<a id="prp-fuzzy-energy"></a>

**Mệnh đề 4.8 · Bình phương sai số cục bộ và cực tiểu theo toàn bộ hệ số**

Cho $f\in L^2([a,b])$, $\mathcal A$ thỏa [Định nghĩa 4.5](#def-partition). Đặt

$
p_i(v)=\left(\int_a^b |v|^2A_i\right)^{1/2},\qquad
J(\mathbf c)=\sum_{i=1}^n p_i(f-c_i)^2.
$

Khi đó $p_i$ là nửa chuẩn trên $L^2([a,b])$, $\sum_i p_i(v)^2=\|v\|_2^2$ và

$
J(\mathbf c)=J(F_{\mathcal A}f)+\sum_i m_i(c_i-F_i[f])^2 .
$

Vì vậy $F_{\mathcal A}f$ là nghiệm cực tiểu duy nhất của $J$ trên $\mathbb R^n$. Đây là tiêu chuẩn (18) của Theorem 4 [[perfilieva2006](../references.md#ref-perfilieva2006), pp. 1002-1004].

**Chứng minh.**

Do $0\le A_i\le1$, $A_i\in L^2$ và [Mệnh đề 2.2](02-functional-analysis.md#prp-holder) cho $|\int f A_i|\le\|f\|_2\|A_i\|_2$. Vậy công thức tích phân của $F_i$ vẫn xác định. Hơn nữa

$
p_i(v)=\|v\sqrt{A_i}\|_2,\qquad
\sum_i p_i(v)^2=\int_a^b |v|^2\sum_i A_i=\|v\|_2^2 .
$

Công thức thứ nhất cho tính đồng nhất tuyệt đối và tam giác. Đặt $d_i=F_i[f]$. Vì $\int_a^b (f-d_i)A_i=0$,

$
\begin{aligned}
p_i(f-c_i)^2
&=p_i(f-d_i)^2+2(d_i-c_i)\int_a^b(f-d_i)A_i+m_i(d_i-c_i)^2\\
&=p_i(f-d_i)^2+m_i(d_i-c_i)^2 .
\end{aligned}
$

Cộng theo $i$ và dùng $m_i>0$. Dấu bằng với giá trị nhỏ nhất chỉ xảy ra khi $c_i=d_i$ với mọi $i$.

$\square$

**Lưu ý khi đọc Lemma 5 của P06.** Nửa chuẩn có thể bằng 0 tại một phần tử khác 0. Với ba điểm chia $0,1/2,1$ và $v=\mathbf1_{(1/2,1]}$ ta có $p_1(v)=0$ nhưng $\|v\|_2^2=1/2$. Để $p_i$ là chuẩn, ta đồng nhất hai hàm bằng nhau hầu khắp nơi theo độ đo $\mathrm d\mu_i=A_i(x)\,\mathrm dx$ trong $L^2([a,b],\mu_i)$. Trên toàn đoạn với độ đo Lebesgue, tổng bình phương các nửa chuẩn mới khôi phục bình phương chuẩn $L^2$.

<a id="prp-fuzzy-vs-projection"></a>

**Mệnh đề 4.9 · So sánh với phép chiếu trực giao toàn cục**

Với $g=R_{\mathcal A}\mathbf c$, ta có

$
J(\mathbf c)=\|f-g\|_2^2+\int_a^b\sum_i A_i(x)(c_i-g(x))^2\,\mathrm dx.
$

Do đó tìm cực tiểu của $J$ và tìm cực tiểu của $\|f-R_{\mathcal A}\mathbf c\|_2^2$ là hai bài toán khác nhau.

**Chứng minh.**

Viết $f-c_i=(f-g)+(g-c_i)$. Nhân bình phương với $A_i$ rồi cộng. Vì $\sum_i A_i=1$ và $\sum_i A_i(g-c_i)=g-g=0$, hạng chéo bằng 0 và

$
\sum_i A_i(f-c_i)^2=(f-g)^2+\sum_i A_i(g-c_i)^2.
$

Tích phân hai vế cho công thức. Theo [Hệ quả 2.1](02-functional-analysis.md#cor-gram-system), đặt $G_{ij}=\int_a^b A_i A_j$, $D=\operatorname{diag}(m_1,\ldots,m_n)$ và $b_i=\int_a^b f A_i$. Hai hệ lần lượt là

$
D\mathbf c_F=\mathbf b,\qquad G\mathbf c_*=\mathbf b.
$

Các hàm cơ sở liên tục độc lập theo [Mệnh đề 4.2](#prp-local-partition) nên cũng độc lập trong $L^2$. Hai hàm kề nhau có tích dương trên một khoảng nên $G_{i,i+1}>0$.

$\square$

<a id="exm-not-projection"></a>

**Ví dụ 4.8 · Phản ví dụ ngay trên không gian sinh**

Trên $[0,2]$ với ba tam giác tại $0,1,2$, chọn $f(x)=x=A_2(x)+2A_3(x)$. Phép chiếu trực giao trả về $f$ với sai số 0. Theo [Mệnh đề 4.6](#prp-weight-matrix),

$
\mathbf c_*=(0,1,2)^\top,\qquad
\mathbf c_F=(1/3,1,5/3)^\top,\qquad
(Q_h^2 f)(0)=(2/3+1)/3=5/9\ne1/3.
$

Do đó $Q_h^2\ne Q_h$. Cận của [Mệnh đề 3.2](03-approximation.md#prp-projection-bound) dành cho phép chiếu không áp dụng trực tiếp cho $Q_h$.

<a id="ft-roi-rac"></a>

## Phép biến đổi F rời rạc

<a id="def-discrete-p06"></a>

**Định nghĩa 4.9 · Tập mẫu đủ dày và biến đổi trên dữ liệu hữu hạn**

Cho $\mathcal A=(A_1,\ldots,A_n)$ thỏa [Định nghĩa 4.5](#def-partition). Cho $P=\{p_1,\ldots,p_m\}\subset[a,b]$ gồm $m$ điểm phân biệt và dữ liệu $y_j=f(p_j)\in\mathbb R$. Các $p_j$ là **điểm quan sát**, còn $x_i$ là **điểm chia** nơi $A_i$ đạt đỉnh. Đặt $a_{ij}=A_i(p_j)$, $d_i=\sum_{j=1}^m a_{ij}$.

Tập $P$ **đủ dày đối với** $\mathcal A$ nếu

$
\forall i\in\{1,\ldots,n\}\ \exists j\in\{1,\ldots,m\}:\ a_{ij}>0
\quad\Longleftrightarrow\quad \min_i d_i>0.
$

Khi đó phép biến đổi F rời rạc và phép tái tạo tại chính các điểm quan sát là

$
F_i^P[\mathbf y]=\frac{\sum_{j=1}^m a_{ij}y_j}{d_i},\qquad
\widehat y_j=\sum_{i=1}^n a_{ij}F_i^P[\mathbf y].
$

Definition 4–5, (20)–(23) [[perfilieva2006](../references.md#ref-perfilieva2006), p. 1004] đặt $n<m$ khi nén dữ liệu. Công thức đại số vẫn có nghĩa với $n=m$ nếu mọi mẫu số dương.

Điều kiện này chỉ đòi $P$ giao với từng **miền dương** của hàm cơ sở. Ví dụ với các tam giác tại $0,1,2$, tập $P=\{0,1/4,1/2,1\}$ có bốn mẫu nhưng $d_3=0$. Điểm $1$ thuộc giá đóng của $A_3$ mà $A_3(1)=0$.

**Đối chiếu với dữ liệu thực nghiệm.** Khi áp dụng phép biến đổi F cho số đo, Novák, Perfilieva và Dvořák tách việc chọn phân hoạch khỏi việc tính các thành phần [[novak2016insight](../references.md#ref-novak2016insight), pp. 94-95]. Hãy lập bảng $a_{ij}=A_i(p_j)$ trước, kiểm tra từng $d_i>0$, rồi mới tính trung bình. Cách kiểm tra này vẫn đúng nếu mẫu rơi đúng vào đầu giá, nơi mức thuộc có thể bằng 0. Xem [ví dụ chọn tham số từ nhiệt độ đo được](06-volterra.md#mo-phong-nhiet) để phân biệt ước lượng tham số của mô hình với xấp xỉ hàm bằng phân hoạch mờ.

<a id="prp-discrete-p06"></a>

**Mệnh đề 4.10 · Tiêu chuẩn cực tiểu, bảo toàn tổng và ổn định**

Đặt $W=(a_{ij})\in\mathbb R^{n\times m}$, $D_P=\operatorname{diag}(d_1,\ldots,d_n)$. Khi mọi $d_i>0$, nghiệm duy nhất cực tiểu hóa $\sum_j a_{ij}(y_j-c)^2$ trên $\mathbb R$ là $c=F_i^P[\mathbf y]$. Ngoài ra

$
\mathbf F^P=D_P^{-1}W\mathbf y,\quad
\widehat{\mathbf y}=S\mathbf y,\quad S=W^\top D_P^{-1}W,\quad
\sum_j\widehat y_j=\sum_jy_j,\quad \|S\|_\infty=1 .
$

**Chứng minh.**

Viết $c_i=F_i^P[\mathbf y]$. Do $\sum_j a_{ij}(y_j-c_i)=0$, khai triển cho

$
\sum_j a_{ij}(y_j-c)^2=\sum_j a_{ij}(y_j-c_i)^2+d_i(c-c_i)^2 .
$

Đây là Lemma 6 của P06 với biến cực tiểu trên $\mathbb R$. Thế công thức trực tiếp vào công thức ngược cho

$
S_{jk}=\sum_i\frac{a_{ij}a_{ik}}{d_i}=S_{kj}\ge0,\qquad
\sum_k S_{jk}=\sum_i\frac{a_{ij}}{d_i}\sum_k a_{ik}=\sum_i a_{ij}=1.
$

Đối xứng cho tổng mỗi cột bằng 1. Do đó $\mathbf1^\top S=\mathbf1^\top$ và $\|S\|_\infty=\max_j\sum_k|S_{jk}|=1$.

$\square$

<a id="exm-five-discrete"></a>

**Ví dụ 4.9 · Năm giá trị quan sát và ba thành phần**

Với tam giác tại $(0,1,2)$, lấy $P=\{0,1/2,1,3/2,2\}$ và $\mathbf y=(0,6,3,9,0)^\top$. Khi đó

$
W=\begin{pmatrix}
1&1/2&0&0&0\\
0&1/2&1&1/2&0\\
0&0&0&1/2&1
\end{pmatrix},
\quad D_P=\operatorname{diag}(3/2,2,3/2).
$

Tính lần lượt

$
\begin{aligned}
W\mathbf y&=(3,21/2,9/2)^\top,\\
D_P^{-1}W\mathbf y&=(2,21/4,3)^\top,\\
\widehat{\mathbf y}&=(2,29/8,21/4,33/8,3)^\top.
\end{aligned}
$

Kiểm tra $\sum_j\widehat y_j=18=\sum_jy_j$. Nếu nối đoạn các quan sát rồi tích phân, ta giải bài toán khác. Nếu dùng quy tắc cầu phương có trọng số $\beta_j>0$, ta thay $a_{ij}$ bằng $\beta_j a_{ij}$ trong **cả tử và mẫu** của bước lấy trung bình. Trường hợp dùng khối lượng tích phân đúng ở mẫu được xét riêng trong [Mệnh đề 4.16](#prp-ft-gauss).

<a id="prp-finite-error"></a>

**Mệnh đề 4.11 · Cận sai số trên tập quan sát**

Đặt $\Omega_i=\max_{j,k:\ a_{ij}a_{ik}>0}|y_j-y_k|$. Khi đó

$
|\widehat y_j-y_j|\le\sum_{i:a_{ij}>0}a_{ij}\Omega_i\le\max_i\Omega_i .
$

**Chứng minh.**

Khi $a_{ij}>0$,

$
|F_i^P[\mathbf y]-y_j|
=\left|\frac1{d_i}\sum_k a_{ik}(y_k-y_j)\right|
\le\frac{\sum_k a_{ik}\Omega_i}{d_i}=\Omega_i .
$

Nhân với $a_{ij}$, cộng theo $i$ và dùng $\sum_i a_{ij}=1$.

$\square$

**Đọc Theorem 5, (24) [[perfilieva2006](../references.md#ref-perfilieva2006), pp. 1004-1005].** Trong bước dựng, bài báo cho phép $n_\varepsilon\le m$. Nếu $p_1=a<p_2<\cdots<p_m=b$ và cho phép $n=m$, chọn $x_i=p_i$ thì $W=\mathrm{Id}_m$ và sai số bằng 0. Với yêu cầu nén nghiêm ngặt $n<m$, không thể bảo đảm độ chính xác tùy ý cho mọi bảng số. Lấy ba mẫu $0,1/2,1$ với giá trị $0,1,0$. Khi $n=2$, mỗi hàm cơ sở đạt 1 tại một đầu đoạn và bằng 0 ở đầu kia. Đặt $r_i=A_i(1/2)$. Khi đó

$
F_i^P=\frac{r_i}{1+r_i}\le\frac12,\qquad
\widehat y_2=\sum_i r_i F_i^P\le\frac12 .
$

Sai số ở giữa ít nhất $1/2$ dù chọn hình dạng nào thỏa [Định nghĩa 4.5](#def-partition).

<a id="hoi-tu-p06"></a>

## Xấp xỉ với phân hoạch bất kỳ

<a id="prp-fuzzy-general-bound"></a>

**Mệnh đề 4.12 · Sai số cục bộ, hội tụ đều và so sánh hai phân hoạch**

Cho $f\in C([a,b])$ và $H=\max_i(x_{i+1}-x_i)$. Với $x\in[x_i,x_{i+1}]$,

$
\max\{|f(x)-F_i[f]|,\ |f(x)-F_{i+1}[f]|\}\le\omega_f(2H).
$

Do đó $\|f-Q_{\mathcal A}f\|_\infty\le\omega_f(2H)$. Nếu $\mathcal B$ là phân hoạch thứ hai có độ mịn $H'$ thì

$
\|Q_{\mathcal A}f-Q_{\mathcal B}f\|_\infty
\le\omega_f(2H)+\omega_f(2H').
$

**Chứng minh.**

Với $j=i$ hoặc $i+1$, mọi $s$ trong giá của $A_j$ đều thỏa $|s-x|\le|s-x_j|+|x_j-x|\le2H$. Do đó

$
\begin{aligned}
|f(x)-F_j[f]|&\le m_j^{-1}\int_a^b |f(x)-f(s)|A_j(s)\,\mathrm ds\le\omega_f(2H),\\
|f(x)-Q_{\mathcal A}f(x)|
&\le\sum_{j=i}^{i+1} A_j(x)|f(x)-F_j[f]|\le\omega_f(2H).
\end{aligned}
$

Lấy supremum theo $x$. Với hai họ, chèn $f$ giữa $Q_{\mathcal A}f$ và $Q_{\mathcal B}f$ rồi dùng bất đẳng thức tam giác.

$\square$

Với $\varepsilon>0$, chọn $\delta>0$ sao cho $\omega_f(\delta)<\varepsilon$. Mọi phép chia có $2H\le\delta$ cho sai số đều nhỏ hơn $\varepsilon$. Đặc biệt, với phân hoạch đều chỉ cần $n\ge\max\{3,1+\lceil 2(b-a)/\delta\rceil\}$. Đây là cách suy ra Lemma 2, Theorem 2 và Corollaries 1–2 của P06. Khi $H=H'=h$ ta được $2\omega_f(2h)$ như Theorem 3 [[perfilieva2006](../references.md#ref-perfilieva2006), pp. 999-1002].

**Bậc tại nút trong.** Nếu phân hoạch đều có hàm sinh bất kỳ và $f\in C^2([a,b])$, đối xứng cho $\int(s-x_i)A_i(s)\,\mathrm ds=0$ khi $1<i<n$. Taylor cho

$
|F_i[f]-f(x_i)|\le\frac{\|f''\|_\infty}{2m_i}\int_a^b(s-x_i)^2 A_i(s)\,\mathrm ds\le \tfrac12 h^2\|f''\|_\infty.
$

**Giới hạn của Lemma 4, (12) trong P06.** Với $f(x)=x$ và tam giác ở đầu trái, $F_1[f]-f(a)=h/3$. Nếu cận $Ch^2$ đúng đồng thời cho mọi nút thì $1/(3h)\le C$ khi $h\to0$, vô lý. Ở đầu phải sai lệch là $-h/3$. Mục tiếp theo tính hằng số riêng cho tam giác và điều kiện để giữ bậc hai trên toàn đoạn.

## Mômen của phân hoạch tam giác đều

Trong mục này cố định $A_0(z)=\max(0,1-|z|)$. Các mômen sau phụ thuộc hình dạng này.

Viết $\omega_i=A_i/m_i$, xem $\xi$ có mật độ $\omega_i$, ký hiệu $E_i[v]=M_{A_i}[v]$. Đặt $\Delta_i=\xi-t_i$, $\theta_1=1,\theta_n=-1$ và $\theta_i=0$ ở trong. Gấp các sườn về cùng một phía cho mật độ của $|\Delta_i|$ là $2(1-x/h)/h$ trên $[0,h]$, kể cả biên.

**Cách đọc một mômen.** Với $X=s-t_i$, mômen 0 kiểm tra chuẩn hóa, mômen 1 cho độ lệch của tâm khối lượng và mômen 2 đo độ rộng quanh **nút**. Phương sai quanh tâm khối lượng bằng $\mu_{i2}-\mu_{i1}^2$. Ở biên hai đại lượng sau không trùng nhau.

<a id="lem-moments"></a>

**Bổ đề 4.3 · Mômen quanh nút**

Đặt $\mu_{ir}=M_{A_i}[(s-t_i)^r]$. Mọi nút có $\mu_{i0}=1,\ \mu_{i2}=h^2/6$. Mômen thứ nhất lần lượt bằng $h/3,0,-h/3$ tại đầu trái, nút trong và đầu phải.

**Chứng minh.**

Với $r\in\{0,1,2\}$, đổi biến $u=|s-t_i|$ trên mỗi sườn. Tích phân trên sườn phải bằng

$
\begin{aligned}
B_r&=\int_0^h u^r(1-u/h)\,\mathrm du\\
&=\left[\frac{u^{r+1}}{r+1}-\frac{u^{r+2}}{h(r+2)}\right]_0^h\\
=\frac{h^{r+1}}{(r+1)(r+2)}.
\end{aligned}
$

Trên sườn trái tích phân bằng $(-1)^rB_r$. Chia cho khối lượng tương ứng,

$
\begin{aligned}
\mu_{1r}&=B_r/B_0,\qquad \mu_{nr}=(-1)^r B_r/B_0,\\
\mu_{ir}&=\frac{1+(-1)^r}{2}\frac{B_r}{B_0}\quad(1<i<n),\\
B_0&=h/2,\quad B_1/B_0=h/3,\quad B_2/B_0=h^2/6 .
\end{aligned}
$

$\square$

Vậy $E_i\Delta_i=\theta_i h/3$, $E_i|\Delta_i|=h/3$ và $E_i|\Delta_i|^3=2h^3/(4\cdot5)=h^3/10$.

![H4.3 · Khối lượng, mômen bậc một và bậc hai của tám nón. Dấu chéo là giá trị giải tích.](../assets/figs/ch04_fig03_moments.svg)

## Tốc độ với tam giác đều

<a id="prp-ft-limit"></a>

**Mệnh đề 4.13 · Hội tụ với dữ liệu liên tục**

Nếu $f\in C(I)$ thì $\|Q_h f-f\|_\infty\le\omega_f(2h)\le 2\omega_f(h)\to0$.

**Chứng minh.**

Cố định $t$. Nếu $A_i(t)A_i(s)>0$ thì $|s-t|\le|s-t_i|+|t_i-t|\le2h$. Từ [Bổ đề 1.2](01-real-analysis.md#lem-weighted-average) và tính chuẩn hóa,

$
\begin{aligned}
Q_h f(t)-f(t)&=\sum_i\frac{A_i(t)}{m_i}\int_I[f(s)-f(t)]A_i(s)\,\mathrm ds,\\
|Q_h f(t)-f(t)|&\le\omega_f(2h)\sum_i\frac{A_i(t)}{m_i}\int_I A_i=\omega_f(2h).
\end{aligned}
$

Với $|x-y|\le2h$, đặt $z=(x+y)/2$. Khi đó

$
|f(x)-f(y)|\le|f(x)-f(z)|+|f(z)-f(y)|\le2\omega_f(h).
$

Lấy supremum và dùng [Định lý 1.1](01-real-analysis.md#thm-heine). Với $f$ Hölder hằng $L$, số mũ $\alpha\in(0,1]$, cận là $L(2h)^\alpha$. Đối chiếu kết quả hội tụ với Theorem 2 [[perfilieva2006](../references.md#ref-perfilieva2006), p. 1001].

$\square$

![H4.7 · Ba hàm có tốc độ khác nhau nhưng sai số tái tạo đều nằm dưới hai lần môđun liên tục.](../assets/figs/ch04_fig07_modulus_bound.svg)

## Sai số tại nút trong và hai đầu

<a id="ham-thu-bien"></a>

### Hàm đồng nhất phát hiện điều gì ở hai đầu?

**Vấn đáp 1.17–1.22.** Trong mục này, $I=[a,b]$, $n\ge3$, $N=n-1$, $h=(b-a)/N$, $t_i=a+(i-1)h$. Đặt

$
A_i(t)=\max\{1-|t-t_i|/h,0\},\quad
F_i[f]=\frac{\int_a^b f(t)A_i(t)\,\mathrm dt}{\int_a^b A_i(t)\,\mathrm dt},\quad
Q_h f(x)=\sum_{i=1}^n F_i[f]A_i(x).
$

$F_i[f]$ là một số, $Q_h f$ là hàm mà P24 ký hiệu $f_{iFT}$. **Bậc 0** chỉ việc dùng một hằng số để xấp xỉ cục bộ. Bậc hội tụ phải được suy ra từ sai số. Hàm hằng $d$ được tái tạo đúng vì $F_i[d]=d$ và $\sum_i A_i=1$. Thử tiếp hàm $\iota(t)=t$.

**Tìm ý tưởng.** Viết $F_i[\iota]-t_i$ như trung bình của $t-t_i$. Ở nút trong hai sườn bù nhau. Tại $a$ chỉ còn phần dương, tại $b$ chỉ còn phần âm. Hãy thử lập luận bằng một điểm trước khi xét toàn đoạn.

<a id="prp-identity-error"></a>

**Mệnh đề 4.14 · Sai số chính xác của hàm đồng nhất**

Với các nón tam giác trên,

$
Q_h\iota(x)-x=\frac h3\bigl(A_1(x)-A_n(x)\bigr),\qquad
\|Q_h\iota-\iota\|_\infty=\frac h3.
$

**Chứng minh.**

Với $1<i<n$, đặt $s=t-t_i$. Tích $s(1-|s|/h)$ lẻ nên tích phân trên $[-h,h]$ bằng 0, suy ra $F_i[\iota]=t_i$. Tại đầu trái, đặt $s=t-a$. Ta có

$
\int_0^h(1-s/h)\,\mathrm ds=h/2,\qquad
\int_0^h s(1-s/h)\,\mathrm ds=\left[\frac{s^2}2-\frac{s^3}{3h}\right]_0^h=\frac{h^2}6.
$

Vậy $F_1[\iota]-a=h/3$. Tại đầu phải, đặt $s=b-t$. Khi $t$ đi từ $b-h$ đến $b$, $s$ đi từ $h$ về $0$, $\mathrm dt=-\mathrm ds$ và $t-b=-s$. Đảo cận cho

$
F_n[\iota]-b=\frac{\int_h^0(-s)(1-s/h)(-\mathrm ds)}{h/2}
=-\frac2h\int_0^h s(1-s/h)\,\mathrm ds=-\frac h3.
$

Nếu $x=t_i+\lambda h$, $0\le\lambda\le1$, thì $\sum_j t_jA_j(x)=(1-\lambda)t_i+\lambda t_{i+1}=x$. Do đó

$
Q_h\iota(x)-x=\sum_j(F_j[\iota]-t_j)A_j(x)=\frac h3(A_1(x)-A_n(x)).
$

Ta có $|A_1-A_n|\le1$ và đạt dấu bằng tại $a,b$.

$\square$

**Vì sao dấu âm vẫn còn khi đổi trọng số?** Dù $A_n$ tăng trên đoạn cuối, ta có $t-b<0$ trong khoảng ấy. Với trọng số $w$ liên tục trên $[b-h,b]$ và dương ở mọi điểm trong, $(t-b)w(t)$ không dương và âm nghiêm ngặt trên một đoạn con có độ dài dương. Tích phân vì thế âm, mẫu số dương. Độ lớn $h/3$ phụ thuộc dạng tam giác.

**Cách ngắn nhất để bác bỏ bậc hai.** Chỉ cần xét $a$. Nếu $h/3\le Ch^2$ với một $C$ cố định trên mọi lưới đủ mịn thì $C\ge1/(3h)\to\infty$, vô lý. Lập luận này không cần tính chuẩn chính xác.

<a id="prp-optimal-ft"></a>

**Mệnh đề 4.15 · Bậc chung tối ưu của phép tái tạo chưa hiệu chỉnh**

Với $f\in C^1(I)$, $\|Q_h f-f\|_\infty\le2h\|f'\|_\infty$. Bậc chung tối ưu theo chuẩn đều bằng 1 trên cả $C^1(I)$ và $C^2(I)$.

**Chứng minh.**

Nếu $A_i(x)A_i(t)>0$ thì $|x-t|\le |x-t_i|+|t_i-t|\le2h$. Đặt $L=\|f'\|_\infty$. Định lý giá trị trung bình cho

$
|F_i[f]-f(x)|\le
\frac{\int_a^b L|t-x|A_i(t)\,\mathrm dt}{\int_a^b A_i(t)\,\mathrm dt}\le2Lh
\quad\text{khi } A_i(x)>0.
$

Nhân với $A_i(x)$ rồi cộng, dùng $\sum_i A_i(x)=1$. Vì $\iota$ thuộc cả hai lớp, [Mệnh đề 4.14](#prp-identity-error) và [Mệnh đề 3.6](03-approximation.md#prp-witness-order) loại mọi số mũ lớn hơn 1.

$\square$

<a id="doi-chieu-lemma-1"></a>

### Kiểm tra Lemma 1 của P24

Đối chiếu [[perfilieva2024volterra](../references.md#ref-perfilieva2024volterra), pp. 3-4], (2)–(8). Bài báo dùng phân hoạch tam giác, trung bình một phía ở biên và phép tái tạo (5). Trong (8), tác giả thêm bớt nội suy tuyến tính $p$. Trên $J_i=[t_i,t_{i+1}]$,

$
\|f-Q_hf\|_{\infty,J_i}\le\|f-p\|_{\infty,J_i}+
\max_{j=i,i+1}|f(t_j)-F_j[f]|.
$

Phép tách này đúng. Bước cần kiểm tra là thay số hạng thứ hai bằng $O(h^2)$ cho **mọi** đoạn. Với $\iota$, số hạng đầu bằng 0, còn số hạng sau bằng $h/3$ trên đoạn đầu và đoạn cuối.

Công thức (6) viết cực đại trên $(a,b)$, cuối chứng minh lại xét $[a,b]$. Trên khoảng mở, $|Q_h\iota-\iota|$ không đạt cực đại nhưng có supremum $h/3$. Ngay cả khi bỏ hẳn hai đầu, chọn $x_h=a+h/2$ cho sai số $h/6$. Ngược lại, với $x$ cố định trong $(a,b)$, chỉ cần $h<\min(x-a,b-x)$ thì sai số bằng 0. Chỉ số đủ lớn ở đây phụ thuộc $x$.

**Dự đoán.** Trên $[0,1]$, so sánh $x=1/8$ cố định với $x_h=h/2$. Kéo số đoạn và đổi cách chọn điểm. Đồ thị biểu diễn sai số có dấu của $\iota$.

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Khi $N\ge8$, điểm $1/8$ đã nằm ngoài miền mà nón trái dương. Điểm $h/2$ luôn ở giữa đoạn đầu. So sánh cả chiều cao và diện tích của hai tam giác khi tăng gấp đôi $N$.

Phản ví dụ và bậc chung ở trên là kết quả kiểm tra của giáo trình. Để đánh giá nghiệm Volterra cần xét thêm phép tích phân, phần dư và ổn định của hệ ở [Chương 8](08-convergence.md#buoi-8-2).

<a id="bac-hai-mien-trong"></a>

### Phần bậc hai còn đúng ở đâu?

Hãy giữ lại số hạng tuyến tính trong Taylor đến khi tính xong mômen thứ nhất. Nó cho biết đạo hàm nào tại hai đầu quyết định bậc trên toàn đoạn.

<a id="thm-inner"></a>

**Định lý 4.1 · Bậc hai trên miền trong**

Với $n\ge3$, $f\in C^2(I)$, đặt $D=\|f''\|_\infty$. Khi đó

$
|F_i[f]-f(t_i)-f'(t_i)\mu_{i1}|\le Dh^2/12,\qquad
\|Q_h f-f\|_{[t_2,t_{n-1}]}\le 5Dh^2/24.
$

Trên toàn miền cộng thêm $h\max(|f'(a)|,|f'(b)|)/3$ vào cận thứ hai.

**Chứng minh.**

**Sai số tại nút.** Tích phân từng phần cho khai triển Taylor tại $t_i$,

$
\begin{aligned}
R_i(s)&=\int_{t_i}^s(s-u)f''(u)\,\mathrm du\\
&=[(s-u)f'(u)]_{t_i}^s+\int_{t_i}^s f'(u)\,\mathrm du\\
&=f(s)-f(t_i)-(s-t_i)f'(t_i), \\
|R_i(s)|&\le D\int_{\min(s,t_i)}^{\max(s,t_i)}|s-u|\,\mathrm du=\tfrac D2(s-t_i)^2 .
\end{aligned}
$

Đặt $d_i=F_i[f]-f(t_i)$ và $\rho_i=M_{A_i}[R_i]$. Lấy trung bình trước khi chặn trị tuyệt đối của phần dư. Theo [Bổ đề 4.3](#lem-moments),

$
\begin{aligned}
d_i&=f'(t_i)\mu_{i1}+\rho_i,\qquad\\
|\rho_i|\le\tfrac D2 M_{A_i}[(s-t_i)^2]=Dh^2/12,\\
d_1&=hf'(a)/3+\rho_1,\quad d_n=-hf'(b)/3+\rho_n,\\
d_i&=\rho_i\qquad (2\le i\le n-1).
\end{aligned}
$

**Sai số tái tạo.** Từ $\Pi_h f=\sum_i f(t_i)A_i$ suy ra

$
\begin{aligned}
Q_h f-f&=(\Pi_h f-f)+\sum_i A_i d_i\\
&=(\Pi_h f-f)+\sum_i A_i\rho_i+\tfrac h3\bigl(f'(a)A_1-f'(b)A_n\bigr).
\end{aligned}
$

Áp dụng [Định lý 3.1](03-approximation.md#thm-interpolation) và $\sum_i A_i=1$ tại từng $t$,

$
\begin{aligned}
|Q_h f(t)-f(t)|&\le \frac{Dh^2}{8}+\frac{Dh^2}{12}\sum_i A_i(t)\\
&\quad+\frac h3\max(|f'(a)|,|f'(b)|)(A_1(t)+A_n(t))\\
&=\frac{5Dh^2}{24}+\frac h3\max(|f'(a)|,|f'(b)|)(A_1(t)+A_n(t)).
\end{aligned}
$

Trên $[t_2,t_{n-1}]$, $A_1+A_n=0$ kể cả khi $n=3$. Trên $I$, $A_1+A_n\le1$. Lấy supremum trên từng miền cho hai cận.

$\square$

**Thử trên hình.** Tăng $N$ từ 4 lên 8 rồi 16. Với $t^2$, theo dõi riêng hai cột số ở biên và trong. Với $1-\cos(2\pi t)$, kiểm tra điều gì xảy ra khi cả hai đạo hàm đầu mút bằng 0.

**Dự đoán.** Với hàm bậc nhất, nút trong có sai số không?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Ghép hai phần đối xứng của tích phân rồi xét nửa nón biên.

<a id="exm-ft-sharp"></a>

**Ví dụ 4.10 · Hằng số nào đạt được?**

Với $f=t^2$ và ô có hai nút trong, $d_i=d_{i+1}=h^2/6$. Sai số của dây cung ở giữa bằng $h^2/4$, cùng dấu với hai sai lệch nút. Tổng $5h^2/12=(5/24)\|f''\|_\infty h^2$ chứng tỏ hằng số miền trong là tốt nhất cho $n\ge4$. Trên $[0,1]$ tại nút cuối, $d_n=-2h/3+h^2/6$. Bậc một ở đó không mâu thuẫn với tính sắc của cận trong.

Tại hai đầu dùng $|a+b|\ge |a|-|b|$. Ta được cận dưới

$
\|f-Q_h f\|_\infty\ge \tfrac h3\max(|f'(a)|,|f'(b)|)-Dh^2/12.
$

<a id="cor-ft-end"></a>

**Hệ quả 4.1 · Điều kiện cần và đủ trên toàn đoạn**

Với $f\in C^2(I)$ cố định, $\|Q_hf-f\|_\infty=O(h^2)$ khi và chỉ khi $f'(a)=f'(b)=0$.

**Chứng minh.**

Nếu hai đạo hàm biên bằng 0, áp dụng trực tiếp [Định lý 4.1](#thm-inner). Ngược lại, giả sử $\|Q_h f-f\|_\infty\le Ch^2$ với mọi $h$ đủ nhỏ. Tại $x=a,b$,

$
\tfrac h3|f'(x)|\le |Q_h f(x)-f(x)|+Dh^2/12\le(C+D/12)h^2.
$

Chia cho $h/3$ rồi cho $h\to0$ suy ra $|f'(x)|=0$.

$\square$

Giáo trình dùng **nửa giá** theo công thức (4) của P24. Dùng đủ hai sườn tại biên đòi định nghĩa hàm ngoài $I$. Hãy thử thác triển ba điểm của Chương 3 trong bài R3. Khi đọc Lemma 1, cần phân biệt supremum trên khoảng mở với supremum trên đoạn nối các nút trong.

![H4.5 · Với hàm mũ, hai sai số miền trong giảm bậc hai, còn sai số toàn đoạn bám sát sai số hai đầu.](../assets/figs/ch04_fig05_error_orders.svg)

<a id="tu-luyen-bien"></a>

### Năm bài tự luyện về sai số biên

**Bài 1.** Với $I=[0,1]$, $n=5$ và $f(t)=t$, tính năm hệ số và sai số tuyệt đối tại $x=1/8$.

**Bài 2.** Cho $E(h)=h^2(2+\cos(\pi\log_2 h))$. Kẹp $E(h)/h^2$ giữa hai hằng dương rồi tính $E(1/2)/E(1)$ và $E(1/4)/E(1/2)$.

**Bài 3.** Dùng tính tuyến tính tìm sai số đều với $f(t)=\alpha t+\beta$. Khi nào hàm được tái tạo đúng?

**Bài 4.** Với $e=Q_h\iota-\iota$, tính $\int_a^b|e(x)|\,\mathrm dx$. Giải thích vì sao bậc sai số phụ thuộc chuẩn.

**Bài 5.** Cho $Ve(x)=\int_a^x K(x,t)e(t)\,\mathrm dt$ với $K$ liên tục và $|K|\le B$. Chặn $\|Ve\|_\infty$ cho sai số ở bài 4. Còn thiếu điều gì để đánh giá nghiệm số?

<details>
<summary>Đối chiếu sau khi tự giải</summary>

**Bài 1.** $h=1/4$ nên $F_h\iota=(1/12,1/4,1/2,3/4,11/12)^T$. Trung bình hai hệ số đầu là $1/6$, trừ $1/8$ được $1/24$.

**Bài 2.** $1\le E(h)/h^2\le3$. Với $h=2^{-j}$, hệ số bằng $2+(-1)^j$. Ba sai số đầu là $3,1/4,3/16$, cho hai tỉ số $1/12$ và $3/4$. Chúng luân phiên mãi dù $E(h)=\Theta(h^2)$.

**Bài 3.** $Q_h f-f=\alpha(Q_h\iota-\iota)$ vì tái tạo đúng hằng. Chuẩn là $|\alpha|h/3$, bằng 0 đúng khi $\alpha=0$.

**Bài 4.** Mỗi tam giác có đáy $h$ và cao $h/3$. Tổng diện tích bằng $2(h/2)(h/3)=h^2/3$. Chuẩn đều giữ chiều cao lớn nhất. Chuẩn tích phân còn tính đến độ rộng miền sai lệch.

**Bài 5.** Với mọi $x$, $|Ve(x)|\le B\int_a^b |e(t)|\,\mathrm dt=Bh^2/3$. Đây mới là một sai số dưới dấu tích phân cho một hàm thử. Cần chặn các thành phần khác của phần dư, chuẩn nghịch đảo và sai số tái tạo.

</details>

<a id="van-dap-123"></a>

### Vấn đáp 1.23 · Điều chỉnh hai hệ số biên

Muốn khôi phục cận đều bậc hai, bạn sẽ tính hai hệ số biên như thế nào? Hãy viết ý tưởng trước khi tính. Kiểm tra với $f(t)=1$ và $f(t)=t$, sau đó nêu dữ liệu cần có và cách chặn phần dư cho $f\in C^2(I)$.

<details>
<summary>Một cách kiểm tra sau khi đã đề xuất phương án</summary>

Thay hai trung bình biên bằng $f(a),f(b)$, giữ nguyên các thành phần trong, gọi ánh xạ mới là $F_h^*$. Nó dương, chuẩn 1, tái tạo affine qua $R_h$ và cho cận $5h^2\|f^{\prime\prime}\|_\infty/24$ khắp $I$ theo chính chứng minh trên. Cần có dữ liệu điểm đáng tin cậy để thực hiện.

</details>

## Cầu phương cho một thành phần

Vì sao không thể áp dụng ngay sai số Gauss cho $fA_i$ rồi coi hằng số là độc lập lưới? Đạo hàm của mỗi sườn có độ lớn $1/h$. Đặt $s=t_i\pm hx$. Sau chuẩn hóa, mỗi sườn dùng tích phân của $(1-x)f(t_i\pm hx)$ trên $[0,1]$, với hệ số 1 ở nút trong, 2 ở biên.

<a id="prp-ft-gauss"></a>

**Mệnh đề 4.16 · Bậc của cầu phương từng sườn**

Dùng Gauss $q$ điểm trên từng sườn và chia cho khối lượng đúng. Với $f\in C^{2q}$, sai số thành phần ở nút trong là $O(h^{2q})$, ở hai biên là $O(h^{2q-1})$. Các hằng độc lập vị trí nút khi $q$ cố định.

**Chứng minh.**

Ký hiệu $G_q$ là quy tắc Gauss trên $[0,1]$, $E_q g=\int_0^1 g-G_q g$. Sau phép đổi biến $s=t_i\pm hu$, hàm cần tích phân ở nút trong là

$
g(u)=\tfrac12(1-u)\bigl[f(t_i+hu)+f(t_i-hu)\bigr].
$

Tại biên chỉ có $g(u)=(1-u)f(t_i\pm hu)$ với dấu hướng vào đoạn. Đây chính là các tích phân đã chia cho $m_i$. Đặt $T_k$ là đa thức Taylor bậc $k$ tại $t_i$, $g_T$ nhận được bằng cách thay $f$ bởi $T_k$.

Ở nút trong chọn $k=2q-1$. Các lũy thừa lẻ triệt tiêu,

$
g_T(u)=(1-u)\sum_{j=0}^{q-1}\frac{f^{(2j)}(t_i)}{(2j)!}(hu)^{2j}.
$

Tại biên chọn $k=2q-2$, khi đó $\deg g_T\le k+1=2q-1$. Trong cả hai trường hợp, [Định lý 3.3](03-approximation.md#thm-gauss) cho $E_q g_T=0$ và các trọng số dương có tổng 1. Do đó

$
\begin{aligned}
|E_q g|&=|E_q(g-g_T)|\le2\|g-g_T\|_\infty\\
&\le\frac{2h^{k+1}}{(k+1)!}\|f^{(k+1)}\|_\infty.
\end{aligned}
$

Thay $k$ tương ứng cho hai số mũ $2q$ và $2q-1$.

$\square$

<a id="exm-one-point"></a>

**Ví dụ 4.11 · Gauss một điểm ở nửa nón**

Ở đầu trái của $[0,1]$, $f(t)=t$, Gauss một điểm cho $h/2$ trong khi thành phần đúng là $h/3$. Sai lệch $h/6$ có bậc một. Vì vậy chặn $O(h^{2q})$ chỉ áp dụng sau khi đã kiểm tra tính đối xứng của hai sườn. Với dữ liệu $C^2$ và $q\ge2$, trừ Taylor bậc một cho sai số $O(h^2)$ ở mọi nút.

<a id="ft-dan"></a>

## Hai phép biến đổi trên dàn có phép dư

Phần này dùng dữ liệu $y_j\in[0,1]$ trên $P\subset[0,1]$ và trình bày nhánh khác của P06, §§5–8 [[perfilieva2006](../references.md#ref-perfilieva2006), pp. 1005-1018]. Hệ Volterra trong P24 dùng phép lấy trung bình trên số thực.

<a id="def-residuated"></a>

**Định nghĩa 4.10 · Phép nhân và phép kéo theo liên hợp**

Trên $[0,1]$ đặt $u\wedge v=\min(u,v)$, $u\vee v=\max(u,v)$. Ký hiệu $\bigwedge,\bigvee$ lần lượt là infimum và supremum. Xét phép nhân $*$ giao hoán, kết hợp, đồng biến theo từng đối số, có đơn vị 1 và phép dư $\Rightarrow$ thỏa

$
u*v\le w\quad\Longleftrightarrow\quad v\le(u\Rightarrow w).
$

Đây là tính liên hợp trong dàn có phép dư (*residuated lattice*). Ví dụ, trong đại số Łukasiewicz,

$
u*v=\max(0,u+v-1),\qquad u\Rightarrow w=\min(1,1-u+w).
$

Thật vậy, vì $w\ge0$ và $v\le1$, bất đẳng thức $\max(0,u+v-1)\le w$ tương đương $v\le\min(1,1-u+w)$.

<a id="def-order-transforms"></a>

**Định nghĩa 4.11 · Biến đổi trên và dưới**

P06, (25), yêu cầu họ hàm cơ sở phủ tập nền, nghĩa là $\forall x\ \exists i:\ A_i(x)>0$. Giả sử thêm $P$ đủ dày theo (20). Với $a_{ij}=A_i(p_j)$, định nghĩa theo (26), (30), (34), (36),

$
\begin{aligned}
F_i^\uparrow[\mathbf y]&=\bigvee_j(a_{ij}*y_j),&
Q^\uparrow_j&=\bigwedge_i(a_{ij}\Rightarrow F_i^\uparrow[\mathbf y]),\\
F_i^\downarrow[\mathbf y]&=\bigwedge_j(a_{ij}\Rightarrow y_j),&
Q^\downarrow_j&=\bigvee_i(a_{ij}*F_i^\downarrow[\mathbf y]).
\end{aligned}
$

Dấu mũi tên phân biệt hai công thức. Mọi phép lấy cực trị ở đây đều trên tập hữu hạn.

<a id="prp-order-transforms"></a>

**Mệnh đề 4.17 · Hai cận và tính cực trị của các hàm tái tạo**

Tại mọi mẫu, $Q^\downarrow_j\le y_j\le Q^\uparrow_j$. Trong các vectơ có cùng $F^\uparrow$ với $\mathbf y$, $\mathbf Q^\uparrow$ lớn nhất theo thứ tự từng thành phần. Tương tự, $\mathbf Q^\downarrow$ nhỏ nhất trong lớp có cùng $F^\downarrow$.

**Chứng minh.**

Đặt $c_i=F_i^\uparrow[\mathbf y]$, $d_i=F_i^\downarrow[\mathbf y]$. Theo liên hợp,

$
\begin{aligned}
a_{ij}*y_j\le c_i&\iff y_j\le(a_{ij}\Rightarrow c_i),\\
d_i\le(a_{ij}\Rightarrow y_j)&\iff a_{ij}*d_i\le y_j.
\end{aligned}
$

Lấy min ở dòng đầu và max ở dòng sau theo $i$ được hai cận. Do $*$ và phép dư theo đối số thứ hai đều đồng biến,

$
\begin{aligned}
c_i&\le F_i^\uparrow[\mathbf Q^\uparrow]=\bigvee_j(a_{ij}*Q^\uparrow_j)\le c_i,\\
d_i&\ge F_i^\downarrow[\mathbf Q^\downarrow]=\bigwedge_j(a_{ij}\Rightarrow Q^\downarrow_j)\ge d_i .
\end{aligned}
$

Hai bất đẳng thức cuối mỗi dòng dùng lại liên hợp với định nghĩa $Q^\uparrow_j,Q^\downarrow_j$. Mọi vectơ có cùng hệ số dùng chung công thức tái tạo nên cũng chịu cùng cận. Đây là nội dung Theorems 6–9 và Corollaries 7–8 của P06.

$\square$

<a id="exm-lukasiewicz"></a>

**Ví dụ 4.12 · Tính thử trong đại số Łukasiewicz**

Với ba điểm quan sát $0,1/2,1$ và $A_1(x)=1-x$, $A_2(x)=x$, lấy $\mathbf y=(0,1,0)^\top$. Hai hàng của $W$ là $(1,1/2,0)$ và $(0,1/2,1)$. Hàng đầu cho

$
F_1^\uparrow=\max(0,1/2,0)=1/2,\quad
F_1^\downarrow=\min(0,1,1)=0,\quad F_1^P=1/3 .
$

Hàng sau cho cùng ba giá trị. Suy ra $\mathbf Q^\uparrow=(1/2,1,1/2)^\top$ và $\mathbf Q^\downarrow=(0,0,0)^\top$. Ở cấp hệ số, $F_1^\uparrow=1/2>1/3=F_1^P$. Ở đây tổng mỗi hàng là $3/2$, nên không áp dụng được điều kiện chuẩn hóa của Theorem 12.

### Phạm vi các kết quả xấp xỉ theo thứ tự

**Các giả thiết của P06, §7.** Đặt $u\leftrightarrow v=(u\Rightarrow v)\wedge(v\Rightarrow u)$. Bài báo dùng thêm $u*(u\Rightarrow v)=u\wedge v$, các tập mờ chuẩn có đỉnh $x_i\in P$, điều kiện nửa phân hoạch (38) và tính tương thích (41),

$
\begin{aligned}
\sup_{x\in[0,1]}(A_i(x)*A_k(x))&\le\inf_{x\in[0,1]}(A_i(x)\leftrightarrow A_k(x)),\\
E(x,y)&=\bigwedge_i(A_i(x)\leftrightarrow A_i(y)),\\
E(p_j,p_k)&\le(y_j\leftrightarrow y_k).
\end{aligned}
$

Khi ấy Theorems 10–11 cho $y_j\leftrightarrow Q_j^\uparrow$ và $y_j\leftrightarrow Q_j^\downarrow$ cùng lớn hơn hoặc bằng $\bigvee_i(a_{ij}*a_{ij})$. Tích $*$ ở đây là phép nhân của dàn.

**Kiểm tra cận.** Từ (38) với $x_i$ là đỉnh, $A_k(x_i)\le A_i(x)\leftrightarrow A_k(x)$ với mọi $x$. Do đó $A_i(x)*A_k(x_i)\le A_k(x)$. Mặt khác, dùng $A_i(x)*A_k(x)\le A_k(x_i)$ từ (38) tại $x_i$. Liên hợp cho $A_i(x)\le A_k(x_i)\leftrightarrow A_k(x)$ với mọi $k$. Dấu bằng khi $k=i$, nên $A_i(x)=E(x_i,x)$. Viết $y(x_i)$ là giá trị quan sát tại đỉnh. Tính tương thích suy ra

$
a_{ij}*y_j\le y(x_i),\qquad a_{ij}*y(x_i)\le y_j.
$

Vì $x_i\in P$, lấy max hoặc min theo $j$ được $F_i^\uparrow=F_i^\downarrow=y(x_i)$. Tại mỗi $j$,

$
\begin{aligned}
(a_{ij}*a_{ij})*Q^\uparrow_j&\le a_{ij}*y(x_i)\le y_j,\\
(a_{ij}*a_{ij})*y_j&\le a_{ij}*y(x_i)\le Q^\downarrow_j .
\end{aligned}
$

Dùng liên hợp và [Mệnh đề 4.17](#prp-order-transforms) cho hai cận cần kiểm tra.

**So sánh trong P06, §8.** Chuẩn hóa theo mẫu ở tr. 1016 nghĩa là $\sum_j a_{ij}=1$ với từng $i$. Đây là tổng theo **hàng**. Ruspini là tổng theo **cột**. Nếu cả hai cùng đúng thì $\sum_{i,j}a_{ij}=n=m$, nên khi $n<m$ cần phân biệt rõ hai quy ước. Trong đại số Łukasiewicz, với mỗi hàng đã chuẩn hóa,

$
\begin{aligned}
a_{ij}*y_j&\le a_{ij}y_j\le\sum_k a_{ik}y_k=F_i^P,\\
F_i^P&\le a_{ij}y_j+1-a_{ij}\le1-a_{ij}+y_j,\quad F_i^P\le1 .
\end{aligned}
$

Lấy max ở dòng đầu, min ở dòng sau cho $F_i^\uparrow\le F_i^P\le F_i^\downarrow$ như Theorem 12. Cuối cùng nếu một phân hoạch cho $\max_j|\widehat y_j-y_j|\le\varepsilon$ thì [Mệnh đề 4.17](#prp-order-transforms) cho $Q_j^\downarrow-\varepsilon\le\widehat y_j\le Q_j^\uparrow+\varepsilon$. Đây là bước so sánh trong Theorem 13, phụ thuộc vào giả thiết sai số rời rạc.

<a id="p06-map"></a>

## Tra cứu khi đọc Perfilieva (2006)

| Vị trí trong P06 | Nội dung và nơi đối chiếu trong sách |
|---|---|
| §2, tr. 995–997 | [Định nghĩa 4.5](#def-partition), [Định nghĩa 4.6](#def-uniform-fuzzy), [Bổ đề 4.1](#lem-profile-mass) |
| §3.1–3.2, tr. 997–1000 | [Định nghĩa 4.7](#def-ft), [Mệnh đề 4.7](#prp-ft-optimal), [Bổ đề 4.2](#lem-mean-p06) và phần đánh giá sai số tại biên |
| §3.3, tr. 1000–1002 | [Định nghĩa 4.8](#def-reconstruct) và [Mệnh đề 4.12](#prp-fuzzy-general-bound) |
| §3.4, tr. 1002–1004 | [Mệnh đề 4.8](#prp-fuzzy-energy) và [Mệnh đề 4.9](#prp-fuzzy-vs-projection) |
| §4, tr. 1004–1005 | [Định nghĩa 4.9](#def-discrete-p06), [Mệnh đề 4.10](#prp-discrete-p06) và [Mệnh đề 4.11](#prp-finite-error) |
| §§5–8, tr. 1005–1018 | [Định nghĩa 4.10](#def-residuated), [Định nghĩa 4.11](#def-order-transforms) và [Mệnh đề 4.17](#prp-order-transforms) |
| §9, tr. 1019–1020 | [Hình chữ nhật và hai tập mẫu](05-f-transform-2d.md#ft-hinh-chu-nhat) |

## Bài tập cuối chương

### Củng cố và đọc bài báo

1. Với năm nút trên $[0,1]$, tính $F_2[s^2]$, $F_5[s^2]$ và đối chiếu bằng mômen.
2. Tính $\|Q_h t-t\|_1$ bằng diện tích. Vì sao bậc hai trong $L^1$ không giải quyết Lemma 1?

3. Với $f(t)=\cos(\pi t)$ hãy dự đoán cận toàn miền. Kiểm tra xem (7)–(8) cần bổ sung điều gì khi chỉ biết $f\in C^2((0,1))\cap C[0,1]$.
4. Tính lát mức $r$ của nón trong, $0<r\le1$.

5. Khối lượng nón đầu so với nón trong bằng bao nhiêu?
6. Vì sao mọi thành phần của hàm 1 đều bằng 1?

7. Tính $F_i[2t-3]$ cho nút trong.
8. Tính $F_1[t]$ trên $[2,3]$ với $n=11$.

9. Tính $F_n[(t-b)^2]$ với $h=0{,}1$.
10. Tìm giá trị nhỏ nhất của $\int(f-c)^2 A_i$.

11. Tính phương sai độ lệch dưới nón trong và nón biên.
12. Chứng minh $\|Q_h\|=1$ mà không tính ma trận.

13. Viết $F_hR_h$ với bốn nút.
14. Dùng bài trước kiểm tra $Q_h^2=Q_h$ với đầu vào $A_1$.

15. Chứng minh bảo toàn tích phân của $Q_h$.
16. Nếu $\|f-g\|_\infty\le\epsilon$, chặn sai số sau hai lần tái tạo và lấy trung bình.

17. Với $f=t^2$, tính $Q_hf-f$ ở giữa ô có hai nút trong.
18. Tìm hằng số tốt nhất trong $|F_1[f]-f(a)|\le C h\|f'\|_\infty$.

19. **Tự dẫn xuất.** Tìm mômen một bên phải của nón cosine nâng tại đầu trái.
20. Tính mômen hai cho cùng hàm sinh tại nút trong và suy ra bậc với dữ liệu $C^2$.

[Đối chiếu bài 1–20](../appendices/solutions.md#mot-bien)

<a id="luyen-04"></a>

### Tính phép biến đổi F từ dữ liệu

21. **Năm mẫu cụ thể.** Tín hiệu affine từng ô nhận các giá trị $(0,6,3,9,0)$ tại $0,1,2,3,4$. Tính đủ năm thành phần F và giá trị tái tạo tại $2{,}25$.
22. **Dữ liệu liên tục.** Trên $[0,2]$ với ba nút, cho $f(t)=1+2t+t^2$. Tính $F_hf$, $Q_h f(1/2)$, sai số tại điểm ấy.
23. **Cùng số đo, hai mô hình.** Dùng đúng ba mẫu của bài trên nhưng nối đoạn trước khi lấy trung bình. Tại sao kết quả khác?
24. **Đo độ nhạy.** Một mẫu trong tăng 6 đơn vị, các mẫu khác giữ nguyên. Tìm thay đổi ở từng hệ số và diện tích tái tạo với $h=1$. Giả sử hai nút kề cũng là nút trong.
25. **Bài toán ngược.** Tín hiệu affine từng ô ở ba nút đều có các thành phần $(1,2,3)^T$. Khôi phục các mẫu $y_1,y_2,y_3$.
26. **Bậc theo miền.** Với $t^2$ trên $[0,1]$, tìm số ô đủ để cận trong không quá $10^{-3}$. Tại số ô đó sai số nút phải là bao nhiêu?
27. **Tín hiệu hằng từng ô.** Trên bốn ô độ dài 1, tín hiệu lần lượt bằng $2,8,4,6$. Tính F ở năm nút.
28. **Tập nền hữu hạn.** Trên $U=\{u,v,w\}$, cho $A=(0,1/2,1)$ và $B=(1,1/2,0)$. Tìm $A_{1/2}$, $A_{1/2}^+$, lõi, miền dương và kiểm tra điều kiện Ruspini.
29. **Tam giác lệch.** Với ba điểm $0,1,3$ của [Ví dụ 4.4](#exm-unequal-hat), tính $m_i$, $F_i[x]$ và $Q_{\mathcal A}x$ tại $x=3/2$.
30. **Hàm sinh.** Hàm $\varphi(u)=(1-u)^2$ trên $[0,1]$ có sinh một phân hoạch đều bằng tịnh tiến cùng một dạng đối xứng được không? Có thể dùng nó để dựng phân hoạch thỏa (1)–(5) như thế nào?
31. **Đủ dày.** Với bốn tam giác tại $0,1,2,3$ và $P=\{0,1/4,1/2,1,3\}$, hãy tìm mẫu số bằng 0, rồi bổ sung một điểm để tính được mọi hệ số.
32. **Biến đổi rời rạc.** Giữ $P,W$ như [Ví dụ 4.9](#exm-five-discrete) nhưng thay dữ liệu bằng $(2,4,8,4,2)^\top$. Tính $\mathbf F^P$, $\widehat{\mathbf y}$ và kiểm tra tổng.
33. **Hai tiêu chuẩn sai số.** Với $f(x)=x$ và các tam giác tại $0,1,2$, tính $\|f-Q_h f\|_2^2$ và so sánh $J((0,1,2)^\top)$ với $J(F_h f)$.
34. **Phép dư.** Với $A_1(x)=1-x$, $A_2(x)=x$ trên $[0,1]$ và ba mẫu tại $0,1/2,1$ có giá trị $1,0,1$, hãy tính hai phép biến đổi và hai phép tái tạo theo Łukasiewicz.

[Đối chiếu bài 21–34](../appendices/solutions.md#loi-04)
